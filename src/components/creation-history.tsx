'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useAccount } from './account-provider';
import { AccountGate } from './dashboard';
import { api, errorMessage } from './api-client';
import { Download, ImageIcon, LoaderCircle, Trash2 } from './icons';

type Job = {
  id: string; status: string; createdAt?: string;
  sourceAssetId: string | null; targetAssetId: string | null;
  resultAssetId: string | null; isMock?: boolean; errorMessage?: string | null;
};
type Page = { jobs: Job[]; hasNext: boolean };
type PhotoKind = 'source' | 'target' | 'result';
const labels: Record<PhotoKind, string> = { source: 'Source face', target: 'Target photo', result: 'Result' };
const asset = (job: Job, kind: PhotoKind) => job[`${kind}AssetId`];
const url = (id: string) => `/api/assets/${id}/download`;
const date = (job: Job) => job.createdAt ? new Date(job.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : 'Date unavailable';

function Photo({id, alt, large = false}: {id: string | null; alt: string; large?: boolean}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [id]);
  return id && !failed ? <img src={url(id)} alt={alt} loading={large ? 'eager' : 'lazy'} onError={() => setFailed(true)} /> :
    <div className="creation-photo-empty"><ImageIcon size={28}/><span>{id ? 'Image unavailable' : 'No image available'}</span></div>;
}

export function HistoryPage() {
  const state = useAccount();
  const authenticated = Boolean(state.account?.authenticated || state.account?.user);
  const [data, setData] = useState<Page>({jobs: [], hasNext: false});
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('newest');
  const [pageSize, setPageSize] = useState(12);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Job | null>(null);
  const [kind, setKind] = useState<PhotoKind>('result');
  const [deleting, setDeleting] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!authenticated) { setLoading(false); return; }
    const controller = new AbortController();
    setLoading(true); setError('');
    api<Page>(`/api/swaps?page=${page}&pageSize=${pageSize}&sort=${sort}`, {signal: controller.signal})
      .then(setData)
      .catch(e => { if (!controller.signal.aborted) setError(errorMessage(e)); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [authenticated, state.account?.user?.id, page, pageSize, sort, reload]);

  useEffect(() => {
    if (!selected) return;
    const modal = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modal?.showModal();
    return () => { modal?.close(); document.body.style.overflow = previous; opener.current?.focus(); };
  }, [selected?.id]);

  function open(job: Job, button: HTMLButtonElement) {
    opener.current = button; setKind(job.resultAssetId ? 'result' : 'source'); setSelected(job);
  }
  async function remove() {
    if (!selected?.resultAssetId || !window.confirm('Permanently delete this saved result? Your source and target photos will remain.')) return;
    setDeleting(true); setError('');
    try {
      await api(`/api/assets/${selected.resultAssetId}`, {method:'DELETE'});
      const updated = {...selected, resultAssetId:null};
      setSelected(updated);
      setData(current => ({...current, jobs:current.jobs.map(job => job.id === updated.id ? updated : job)}));
    } catch(e) { setError(errorMessage(e)); }
    finally { setDeleting(false); }
  }

  return <>
    <div className="page-header"><div className="eyebrow">YOUR PHOTO COLLECTION</div><h1>My creations.</h1><p>Revisit every swap. Open a creation to see its source, target, and result.</p></div>
    <AccountGate {...state}>
      <div className="creations-toolbar">
        <label>Sort by<select value={sort} onChange={e => {setSort(e.target.value); setPage(1);}}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
        <label>Per page<select value={pageSize} onChange={e => {setPageSize(Number(e.target.value)); setPage(1);}}>{[12,24,48].map(n => <option key={n} value={n}>{n} creations</option>)}</select></label>
        <button className="button button-outline" disabled={loading} onClick={() => setReload(n => n+1)}>Refresh</button>
        <Link href="/face-swap" className="button button-dark">Create a swap</Link>
      </div>
      {error && !selected && <div role="alert" className="inline-notice">{error}<button className="button button-outline" onClick={() => setReload(n => n+1)}>Try again</button></div>}
      {loading ? <div className="loading-line" role="status"><LoaderCircle className="spin" size={18}/>Loading your creations…</div> : error ? null : data.jobs.length ? <div className="creations-grid">{data.jobs.map(job =>
        <article className="creation-card" key={job.id}>
          <button className="creation-open" onClick={e => open(job,e.currentTarget)} aria-label={`Open creation from ${date(job)}`}>
            <Photo id={job.resultAssetId} alt="Saved face swap result"/>
            <span className="creation-open-label">View photos ↗</span>
          </button>
          <div className="creation-card-meta"><span className="tiny-tag">{job.status.replaceAll('_',' ')}{job.isMock ? ' · Preview' : ''}</span><time dateTime={job.createdAt}>{date(job)}</time>
            <div className="creation-card-actions"><button className="button button-outline" onClick={e => open(job,e.currentTarget)}>Source · Target · Result</button>{job.resultAssetId && <a className="button button-outline" href={url(job.resultAssetId)} download aria-label="Download result"><Download size={17}/></a>}</div>
          </div>
        </article>)}</div> : <div className="empty-state"><ImageIcon size={32}/><h2>{page > 1 ? 'No creations on this page.' : 'Your first creation belongs here.'}</h2><p>{page > 1 ? 'Return to the previous page to view your photos.' : 'Your completed swaps and processing jobs will appear here.'}</p></div>}
      <nav className="creations-pagination" aria-label="Creations pages"><button className="button button-outline" disabled={loading || page === 1} onClick={() => setPage(n => n-1)}>← Previous</button><span aria-live="polite">Page {page}</span><button className="button button-outline" disabled={loading || Boolean(error) || !data.hasNext} onClick={() => setPage(n => n+1)}>Next →</button></nav>
    </AccountGate>
    {selected && <dialog ref={dialog} className="creation-dialog" aria-labelledby="creation-viewer-title" onCancel={() => setSelected(null)} onClose={() => setSelected(null)}>
      <div className="creation-dialog-header"><div><h2 id="creation-viewer-title">Your creation</h2><p>{date(selected)} · {selected.status.replaceAll('_',' ')}</p></div><button className="button button-outline" onClick={() => setSelected(null)} autoFocus aria-label="Close image viewer">Close ✕</button></div>
      <div className="creation-photo-choices" role="group" aria-label="Choose photo">{(['source','target','result'] as const).map(value =>
        <button key={value} aria-pressed={kind===value} onClick={() => setKind(value)}><Photo id={asset(selected,value)} alt=""/><span>{labels[value]}</span></button>)}</div>
      <div className="creation-large-photo"><Photo key={kind} id={asset(selected,kind)} alt={labels[kind]} large/></div>
      {selected.errorMessage && <p className="inline-notice">{selected.errorMessage}</p>}
      {error && <p role="alert" className="inline-notice">{error}</p>}
      <div className="creation-viewer-actions"><strong>{labels[kind]}</strong>{asset(selected,kind) && <><a className="button button-outline" href={url(asset(selected,kind)!)} target="_blank" rel="noopener noreferrer">Open full size ↗</a><a className="button button-dark" href={url(asset(selected,kind)!)} download><Download size={16}/>Download</a></>}{kind==='result' && selected.resultAssetId && <button className="button button-outline" disabled={deleting} onClick={remove}><Trash2 size={16}/>{deleting?'Deleting…':'Delete result'}</button>}</div>
    </dialog>}
  </>;
}
