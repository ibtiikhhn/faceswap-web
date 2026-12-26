'use client';
import { useEffect,useRef,useState } from 'react';
import Link from 'next/link';
import { ImagePlus,Upload,Sparkles,ShieldCheck,Check,LoaderCircle,CircleAlert,ArrowUpRight,Download,RefreshCw,MoveHorizontal,Layers } from './icons';
import { api,ApiError,apiErrorFromBody,errorMessage } from './api-client';
import { localizedPath, type Locale } from '@/lib/localization';
import { studioCopy, type StudioCopy } from './swap-studio-copy';
import { swapErrorDetails } from './swap-error';
import { useAccount } from './account-provider';
import { accountPresentation } from '@/lib/account-presentation';
type Job={id:string;status:string;resultAssetId?:string|null;isMock?:boolean;errorMessage?:string|null;failure?:ApiError};
function normalize(raw:any):Job{return {...raw,failure:apiErrorFromBody({...raw,message:raw.errorMessage??raw.error_message??raw.message,code:raw.errorCode??raw.error_code??raw.code},typeof raw.http_status==='number'?raw.http_status:undefined,'This swap could not be completed.'),status:raw.status??raw.state,resultAssetId:raw.resultAssetId??raw.result_asset_id,errorMessage:raw.errorMessage??raw.error_message,isMock:raw.isMock??raw.result_metadata?.mock};}
const terminal=new Set(['succeeded','failed','canceled']);
export function SwapStudio({ initialTarget, locale = 'en' }: {
  initialTarget?: { src: string; title: string };
  locale?: Locale;
} = {}) {
 const copy = studioCopy[locale];
 const signInHref = `${localizedPath('login', locale)}?next=${localizedPath('pricing', locale)}`;
 const [providerConsent,setProviderConsent]=useState(false);
 const [templateLoading,setTemplateLoading]=useState(Boolean(initialTarget));
 const templateAbort=useRef<AbortController|null>(null);
 const accountState=useAccount();const accountView=accountPresentation(accountState.account,accountState.loading,accountState.error,locale);
 const [source,setSource]=useState<File|null>(null);const [target,setTarget]=useState<File|null>(null);const [targetPreview,setTargetPreview]=useState('');const [job,setJob]=useState<Job|null>(null);const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [needsAccount,setNeedsAccount]=useState(false);const [phase,setPhase]=useState('');const pollAbort=useRef<AbortController|null>(null);const requestKey=useRef<string|null>(null);
 useEffect(() => {
  if (!initialTarget) return;
  const controller = new AbortController();
  templateAbort.current = controller;
  setTemplateLoading(true);
  async function loadTemplate() {
   try {
    const response = await fetch(initialTarget!.src, { signal: controller.signal });
    if (!response.ok) throw new Error(copy.templateError);
    const blob = await response.blob();
    if (controller.signal.aborted) return;
    setTarget(new File([blob], initialTarget!.title + '.webp', { type: 'image/webp' }));
   } catch (error) {
    if (!controller.signal.aborted) setError(locale === 'en' ? errorMessage(error) : copy.templateError);
   } finally {
    if (!controller.signal.aborted) setTemplateLoading(false);
   }
  }
  void loadTemplate();
  return () => controller.abort();
 }, [initialTarget, locale, copy.templateError]);
 useEffect(()=>{if(!target){setTargetPreview('');return;}const url=URL.createObjectURL(target);setTargetPreview(url);return()=>URL.revokeObjectURL(url);},[target]);
 useEffect(()=>()=>pollAbort.current?.abort(),[]);
 const [failure,setFailure]=useState<ReturnType<typeof swapErrorDetails>|null>(null);
 const uploadedAssets=useRef<{source?:string;target?:string}>({});
 const inFlight=useRef(false);
 const supportTask=useRef<string|undefined>(undefined);
 const submissionBlocked=Boolean(failure&&(['invalid-image','retired','unknown-completion'].includes(failure.kind)||(failure.kind==='service'&&!failure.canRetry)));
 const resultUrl=job?.resultAssetId?`/api/assets/${encodeURIComponent(job.resultAssetId)}/download`:'';
 async function run(checkStatusOnly=false){
  if(inFlight.current||busy||templateLoading||(!checkStatusOnly&&submissionBlocked)||!source||!target||accountState.account?.service?.mockSwap===undefined||(!accountState.account.service.mockSwap&&!providerConsent))return;
  if(checkStatusOnly&&(!job||terminal.has(job.status)))return;
  inFlight.current=true;setBusy(true);setError('');setFailure(null);setNeedsAccount(false);setPhase(copy.phases.preparing);
  const controller=new AbortController();pollAbort.current=controller;
  try{
   let current=job&&!terminal.has(job.status)?job:null;
   if(current){
    setPhase(copy.phases.checking);
    const update=await api<{job:Job;swap?:unknown}>(`/api/swaps/${encodeURIComponent(current.id)}`,{signal:controller.signal});
    current=normalize({...update.swap as object,...update.job});setJob(current);
   }else{
    setJob(null);
    await api('/api/guest',{method:'POST',signal:controller.signal});setPhase(copy.phases.uploading);
    const upload=async(file:File,kind:'source'|'target')=>{
     if(uploadedAssets.current[kind])return uploadedAssets.current[kind]!;
     const body=new FormData();body.append('file',file);body.append('kind',kind);
     const data=await api<{asset?:{id:string};id?:string}>('/api/uploads',{method:'POST',body,signal:controller.signal});
     const id=data.asset?.id??data.id;if(!id)throw new Error('The upload could not be saved. Please try again.');
     uploadedAssets.current[kind]=id;return id;
    };
    const sourceAssetId=await upload(source,'source');const targetAssetId=await upload(target,'target');
    setPhase(copy.phases.creating);requestKey.current??=crypto.randomUUID();
    const response=await api<{job:Job;swap?:unknown}>('/api/swaps',{method:'POST',body:JSON.stringify({sourceAssetId,targetAssetId,providerConsent,requestKey:requestKey.current}),signal:controller.signal});
    current=normalize({...response.swap as object,...response.job});setJob(current);
   }
   for(let attempt=0;!terminal.has(current.status)&&attempt<120;attempt++){
    setPhase(current.status==='queued'?copy.phases.queued:copy.phases.working);
    await new Promise<void>((resolve,reject)=>{const abort=()=>{clearTimeout(timer);reject(new DOMException('Aborted','AbortError'));};const timer=setTimeout(()=>{controller.signal.removeEventListener('abort',abort);resolve();},Math.min(1500+attempt*100,5000));controller.signal.addEventListener('abort',abort,{once:true});});
    const update=await api<{job:Job;swap?:unknown}>(`/api/swaps/${encodeURIComponent(current.id)}`,{signal:controller.signal});current=normalize({...update.swap as object,...update.job});setJob(current);
   }
   if(current.status==='failed'||current.status==='canceled'){requestKey.current=null;throw current.failure;}
   if(!terminal.has(current.status))throw new ApiError('Your swap is still processing.','completion_unknown',504,false,current.failure?.taskId);
   requestKey.current=null;
  }catch(e){
   if(e instanceof DOMException&&e.name==='AbortError')return;
   const details=swapErrorDetails(e, locale);supportTask.current=details.taskId??supportTask.current;
   setError(details.message);setFailure({...details,taskId:supportTask.current});
   if(e instanceof ApiError&&['credits_required','trial_used','subscription_required','auth_required','unauthorized','payment_required','TRIAL_USED','SUBSCRIPTION_REQUIRED'].includes(e.code??''))setNeedsAccount(true);
  }finally{inFlight.current=false;setBusy(false);setPhase('');void accountState.refresh();}
 }
 function reset(){setJob(null);setError('');setFailure(null);setNeedsAccount(false);setPhase('');requestKey.current=null;uploadedAssets.current={};supportTask.current=undefined;}

 if (accountState.account?.service?.swapsEnabled === false) {
  return <div className="studio-card"><div className="panel">
   <span className="tiny-tag">{copy.closed.tag}</span>
   <h2>{copy.closed.title}</h2>
   <p>{copy.closed.message}</p>
   <p>{copy.closed.contact} <a href="mailto:jasperburges0@gmail.com">jasperburges0@gmail.com</a>.</p>
   <Link className="button button-outline" href={locale === 'en' ? '/blog' : localizedPath('guide', locale)}>
    {copy.closed.guide} <ArrowUpRight size={14}/>
   </Link>
  </div></div>;
 }

 const mockSwap = accountState.account?.service?.mockSwap;
 return <div className="studio-card">
  <div className="studio-topbar">
   <span className="studio-topbar-title"><Layers size={15}/>{copy.title} <span className="tiny-tag">{copy.tag}</span></span>
   <span className="studio-topbar-meta"><ShieldCheck size={12}/>{copy.private}</span>
  </div>
  {templateLoading && <p role="status" style={{padding:16}}>{copy.loadingTemplate}</p>}
  <div className="studio-main">
   <div>
    <div className="upload-column-heading"><span className="number-circle">1</span>{copy.source.title}</div>
    <UploadZone copy={copy} kind="source" file={source} disabled={busy} onChange={file=>{
     setSource(file);setProviderConsent(false);reset();
    }} onError={setError}/>
    <p className="upload-help"><Check size={11}/>{copy.source.help}</p>
   </div>
   <div>
    <div className="upload-column-heading"><span className="number-circle">2</span>{copy.target.title}</div>
    <UploadZone copy={copy} kind="target" file={target} disabled={busy} onChange={file=>{
     templateAbort.current?.abort();setTemplateLoading(false);setTarget(file);setProviderConsent(false);reset();
    }} onError={setError}/>
    <p className="upload-help"><Check size={11}/>{copy.target.help}</p>
   </div>
   <div className="preview-column">
    <div className="upload-column-heading"><Sparkles size={15}/>{copy.resultTitle}
     {job?.status==='succeeded' && <span className="tiny-tag">{job.isMock ? copy.preview.toUpperCase() : copy.resultBadge}</span>}
    </div>
    {job?.status==='succeeded' && resultUrl ? <>
     <Comparison before={targetPreview} after={resultUrl} isMock={Boolean(job.isMock)} copy={copy}/>
     <div className="result-actions">
      <a className="button button-dark" href={resultUrl} download><Download size={13}/>{copy.download}</a>
      <button className="button button-outline" onClick={reset}><RefreshCw size={13}/>{copy.restart}</button>
     </div>
    </> : <>
     <div className="result-empty">
      {busy ? <LoaderCircle size={31} strokeWidth={1.3} className="spin"/> : <Sparkles size={31} strokeWidth={1.2}/>}
      <p aria-live="polite">{busy ? phase : copy.empty}</p>
      <p className="result-subtext">{busy ? copy.busyHint : copy.emptyHint}</p>
     </div>
     {mockSwap === false && <label className="provider-consent">
      <input type="checkbox" checked={providerConsent} disabled={busy} onChange={event=>setProviderConsent(event.target.checked)}/>
      <span>{copy.consent} <Link href="/privacy#photos">{copy.photoDetails}</Link></span>
     </label>}
     <button className="button button-lime swap-action"
      disabled={submissionBlocked || !source || !target || busy || templateLoading || mockSwap===undefined || (!mockSwap && !providerConsent)}
      onClick={()=>void run()}>
      {busy ? <LoaderCircle size={14} className="spin"/> : <Sparkles size={14}/>} {busy ? copy.phases.creating : failure?.canRetry ? copy.retry : copy.swap}
      {!busy && <ArrowUpRight size={14}/>}
     </button>
     <p className="credits-note">{accountView.note}{' '}
      {accountView.signedIn ? <Link href={localizedPath('billing', locale)}>{copy.plan}</Link>
       : accountState.account?.trial?.state==='consumed' ? <Link href={signInHref}>{copy.google}</Link> : null}
     </p>
    </>}
   </div>
  </div>
  {mockSwap && <div className="setup-notice"><CircleAlert size={14}/><span>{copy.previewNotice}</span></div>}
  {error && <div role="alert" className="setup-notice error-notice"><CircleAlert size={14}/>
   <div data-error-code={failure?.code}>
    {error}
    {failure?.guidance && <p>{failure.guidance}</p>}
    {failure?.code && <p>{copy.errorCode}: <code>{failure.code}</code></p>}
    {failure?.taskId && <p>{copy.taskId}: <code style={{overflowWrap:'anywhere'}}>{failure.taskId}</code></p>}
    {failure?.kind==='unknown-completion' && <>
     <Link className="text-link" href={localizedPath('history', locale)}>{copy.history}</Link>
     {job && !terminal.has(job.status) && <button type="button" className="button button-outline" disabled={busy} onClick={()=>void run(true)}>{copy.checkStatus}</button>}
    </>}
    {needsAccount && <> <Link className="text-link" href={accountView.signedIn ? localizedPath('billing', locale) : signInHref}>
     {accountView.signedIn ? copy.manage : copy.signIn} <ArrowUpRight size={12}/>
    </Link></>}
   </div>
  </div>}
  <p className="upload-consent">
   {copy.permissions} <Link href="/terms">{copy.terms}</Link>. {copy.privacyLead} <Link href="/privacy">{copy.privacy}</Link>.
  </p>
  <div className="studio-bottom">
   <span><ShieldCheck size={12}/>{copy.retention}</span>
   <span>{copy.formats}</span>
  </div>
 </div>;
}

function UploadZone({file,kind,copy,disabled,onChange,onError}: {
 file: File | null;
 kind: 'source' | 'target';
 copy: StudioCopy;
 disabled: boolean;
 onChange: (file: File) => void;
 onError: (message: string) => void;
}) {
 const {label,description,alt} = copy[kind];
 const input = useRef<HTMLInputElement>(null);
 const [preview,setPreview] = useState('');
 const [dragging,setDragging] = useState(false);
 useEffect(()=>{
  if(!file){setPreview('');return;}
  const url=URL.createObjectURL(file);
  setPreview(url);
  return()=>URL.revokeObjectURL(url);
 },[file]);
 function choose(candidate:File|undefined){
  if(!candidate)return;
  if(!['image/jpeg','image/png','image/webp'].includes(candidate.type)){onError(copy.invalidType);return;}
  if(candidate.size>10*1024*1024){onError(copy.tooLarge);return;}
  onError('');onChange(candidate);
 }
 return <div>
  <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" disabled={disabled} tabIndex={-1} aria-label={label}
   style={{display:'none'}} onChange={e=>{choose(e.target.files?.[0]);e.target.value='';}}/>
  <button type="button" className={`upload-drop ${dragging?'dragging':''}`} disabled={disabled}
   onClick={()=>input.current?.click()}
   onDragOver={e=>{e.preventDefault();if(!disabled)setDragging(true);}}
   onDragLeave={()=>setDragging(false)}
   onDrop={e=>{e.preventDefault();setDragging(false);if(!disabled)choose(e.dataTransfer.files[0]);}}
   aria-label={file ? copy.replaceLabel(copy[kind],file.name) : label}>
   {preview ? <>
    <img className="uploaded-photo" src={preview} alt={alt}/>
    <span className="upload-replace">{copy.replace}</span>
   </> : <>
    <div className="upload-icon"><ImagePlus size={22} strokeWidth={1.5}/></div>
    <strong>{label}</strong>
    <span>{description}<br/>{copy.drag}</span>
    <span className="browse-label"><Upload size={10} style={{display:'inline',verticalAlign:'middle',marginRight:5}}/>{copy.browse}</span>
   </>}
  </button>
 </div>;
}

function Comparison({before,after,isMock,copy}: {before:string;after:string;isMock:boolean;copy:StudioCopy}){
 const [position,setPosition]=useState(50);
 return <div className="compare-view">
  <img src={before} alt={copy.originalAlt}/>
  <div className="compare-after" style={{clipPath:`inset(0 0 0 ${position}%)`}}>
   <img src={after} alt={isMock ? copy.previewAlt : copy.resultAlt}/>
  </div>
  <span className="compare-label before">{copy.original}</span>
  <span className="compare-label after">{isMock ? copy.preview : copy.result}</span>
  <div className="compare-divider" style={{left:`${position}%`}}><span className="compare-handle"><MoveHorizontal size={14}/></span></div>
  <input type="range" min={0} max={100} value={position} onChange={e=>setPosition(Number(e.target.value))} aria-label={copy.compare}/>
 </div>;
}
