'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useAccount } from './account-provider';
import { AccountGate } from './dashboard';
import { api } from './api-client';
import { localizedPath, type Locale } from '@/lib/localization';
import { creationDate, creationNotice, historyCopy } from './creation-history-copy';
import { Download, ImageIcon, LoaderCircle, Trash2 } from './icons';

type Job = {
  id: string; tool?: string | null; status: string; createdAt?: string;
  sourceAssetId: string | null; targetAssetId: string | null;
  resultAssetId: string | null; isMock?: boolean; errorMessage?: string | null; errorCode?: string | null;
};
type Page = { jobs: Job[]; hasNext: boolean };
type PhotoKind = 'source' | 'target' | 'result';
const asset = (job: Job, kind: PhotoKind) => job[`${kind}AssetId`];
const url = (id: string) => `/api/assets/${id}/download`;

function Photo({id, alt, locale, large = false}: {id: string | null; alt: string; locale: Locale; large?: boolean}) {
  const copy = historyCopy[locale];
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [id]);
  return id && !failed ? <img src={url(id)} alt={alt} loading={large ? 'eager' : 'lazy'} onError={() => setFailed(true)} /> :
    <div className="creation-photo-empty"><ImageIcon size={28}/><span>{id ? copy.imageError : copy.missing}</span></div>;
}

export function HistoryPage({ locale = 'en' }: { locale?: Locale } = {}) {
  const copy = historyCopy[locale];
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
      .catch(e => { if (!controller.signal.aborted) setError(copy.loadError(e)); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [authenticated, state.account?.user?.id, page, pageSize, sort, reload, copy]);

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
    if (!selected?.resultAssetId || !window.confirm(copy.confirm)) return;
    setDeleting(true); setError('');
    try {
      await api(`/api/assets/${selected.resultAssetId}`, {method:'DELETE'});
      const updated = {...selected, resultAssetId:null};
      setSelected(updated);
      setData(current => ({...current, jobs:current.jobs.map(job => job.id === updated.id ? updated : job)}));
    } catch(e) { setError(copy.deleteError(e)); }
    finally { setDeleting(false); }
  }

  const labels = selected?.tool ? { ...copy.labels, source: copy.original } : copy.labels;
  const selectedAsset = selected && asset(selected, kind);
  const notice = selected && creationNotice(selected, locale);

  return <>
    <div className="page-header">
      <div className="eyebrow">{copy.eyebrow}</div>
      <h1>{copy.title}</h1>
      <p>{copy.description}</p>
    </div>
    <AccountGate {...state} locale={locale}>
      <div className="creations-toolbar">
        <label>{copy.sort}
          <select value={sort} onChange={e => {setSort(e.target.value); setPage(1);}}>
            <option value="newest">{copy.newest}</option>
            <option value="oldest">{copy.oldest}</option>
          </select>
        </label>
        <label>{copy.pageSize}
          <select value={pageSize} onChange={e => {setPageSize(Number(e.target.value)); setPage(1);}}>
            {[12,24,48].map(n => <option key={n} value={n}>{copy.count(n)}</option>)}
          </select>
        </label>
        <button className="button button-outline" disabled={loading} onClick={() => setReload(n => n+1)}>{copy.refresh}</button>
        <Link href={localizedPath('editor', locale)} className="button button-dark">{copy.create}</Link>
      </div>
      {error && !selected && <div role="alert" className="inline-notice">
        {error}
        <button className="button button-outline" onClick={() => setReload(n => n+1)}>{copy.retry}</button>
      </div>}
      {loading ? <div className="loading-line" role="status"><LoaderCircle className="spin" size={18}/>{copy.loading}</div>
        : error ? null
        : data.jobs.length ? <div className="creations-grid">{data.jobs.map(job => {
          const date = creationDate(job.createdAt, locale);
          return <article className="creation-card" key={job.id}>
            <button className="creation-open" onClick={e => open(job,e.currentTarget)} aria-label={copy.open(date)}>
              <Photo id={job.resultAssetId} alt={copy.saved} locale={locale}/>
              <span className="creation-open-label">{copy.view} ↗</span>
            </button>
            <div className="creation-card-meta">
              <span className="tiny-tag">{job.tool && copy.tool(job.tool) + ' · '}{copy.status(job.status)}{job.isMock && ' · ' + copy.preview}</span>
              <time dateTime={job.createdAt}>{date}</time>
              <div className="creation-card-actions">
                <button className="button button-outline" onClick={e => open(job,e.currentTarget)}>{job.tool ? copy.toolPhotos : copy.swapPhotos}</button>
                {job.resultAssetId && <a className="button button-outline" href={url(job.resultAssetId)} download aria-label={copy.downloadResult}><Download size={17}/></a>}
              </div>
            </div>
          </article>;
        })}</div>
        : <div className="empty-state">
          <ImageIcon size={32}/>
          <h2>{page > 1 ? copy.noResults : copy.empty}</h2>
          <p>{page > 1 ? copy.previousHint : copy.emptyHint}</p>
        </div>}
      <nav className="creations-pagination" aria-label={copy.pages}>
        <button className="button button-outline" disabled={loading || page === 1} onClick={() => setPage(n => n-1)}>← {copy.previous}</button>
        <span aria-live="polite">{copy.page} {page}</span>
        <button className="button button-outline" disabled={loading || Boolean(error) || !data.hasNext} onClick={() => setPage(n => n+1)}>{copy.next} →</button>
      </nav>
    </AccountGate>
    {selected && <dialog ref={dialog} className="creation-dialog" aria-labelledby="creation-viewer-title" onCancel={() => setSelected(null)} onClose={() => setSelected(null)}>
      <div className="creation-dialog-header">
        <div>
          <h2 id="creation-viewer-title">{copy.dialogTitle}</h2>
          <p>{creationDate(selected.createdAt, locale)} · {copy.status(selected.status)}</p>
        </div>
        <button className="button button-outline" onClick={() => setSelected(null)} autoFocus aria-label={copy.closeLabel}>{copy.close} ✕</button>
      </div>
      <div className="creation-photo-choices" role="group" aria-label={copy.choose}>
        {(['source','target','result'] as const).filter(value => value !== 'target' || !selected.tool).map(value =>
          <button key={value} aria-pressed={kind===value} onClick={() => setKind(value)}>
            <Photo id={asset(selected,value)} alt="" locale={locale}/>
            <span>{labels[value]}</span>
          </button>)}
      </div>
      <div className="creation-large-photo"><Photo key={kind} id={selectedAsset} alt={labels[kind]} large locale={locale}/></div>
      {notice && <p className="inline-notice">{notice}</p>}
      {error && <p role="alert" className="inline-notice">{error}</p>}
      <div className="creation-viewer-actions">
        <strong>{labels[kind]}</strong>
        {selectedAsset && <>
          <a className="button button-outline" href={url(selectedAsset)} target="_blank" rel="noopener noreferrer">{copy.fullSize} ↗</a>
          <a className="button button-dark" href={url(selectedAsset)} download><Download size={16}/>{copy.download}</a>
        </>}
        {kind==='result' && selected.resultAssetId && <button className="button button-outline" disabled={deleting} onClick={remove}>
          <Trash2 size={16}/>{deleting ? copy.deleting : copy.remove}
        </button>}
      </div>
    </dialog>}
  </>;
}
