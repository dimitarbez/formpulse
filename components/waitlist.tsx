'use client';
import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import { Dialog } from 'radix-ui';
import { ArrowRight, CheckCircle2, Globe2, LoaderCircle, X } from 'lucide-react';
import { Button } from './ui/button';
import { api, base } from '@/lib/config';
export type Access = {website?:string; plan?:string; source:string};
export function normalizeWebsite(raw:string) {
 const input=raw.trim(); if(!input || input.length>2048 || /[\u0000-\u0020\u007f\\]/.test(input)) throw Error('Enter a valid website URL.');
 let url:URL;
 try {url=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(input)?input:'https://'+input);} catch {throw Error('Enter a valid website URL, such as example.com.');}
 const host=url.hostname.replace(/\.$/,'');
 if(!['http:','https:'].includes(url.protocol) || !host.includes('.') || /^\d+(?:\.\d+){3}$/.test(host) || /(?:^|\.)(?:localhost|local|internal|lan|home\.arpa)$/i.test(host) || !host.split('.').every(label=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)) || url.username || url.password) throw Error('Enter a website URL with a public domain, such as example.com.');
 url.search=''; url.hash=''; return url.toString();
}
export function track(event:'cta_click'|'pricing_interest', data:Access) {
 if(!api) return;
 void fetch(api+'/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,source:data.source,plan:data.plan}),keepalive:true,credentials:'omit'}).catch(()=>{});
}
export function UrlForm({source,onAccess}:{source:string,onAccess:(v:Access)=>void}) {
 const [value,setValue]=useState(''); const [error,setError]=useState('');
 function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault();
  try {const website=normalizeWebsite(value);setError('');onAccess({source,website});}
  catch(err){setError((err as Error).message);}
 }
 return <div className="url-wrap"><form className="url-form" onSubmit={submit} noValidate>
  <div className="url-entry"><Globe2 size={17} aria-hidden="true"/><label className="sr-only" htmlFor={'site-'+source}>Your website URL</label><input id={'site-'+source} inputMode="url" autoComplete="url" placeholder="yourwebsite.com" value={value} onChange={e=>{setValue(e.target.value);if(error)setError('');}} aria-invalid={!!error} aria-describedby={error?'error-'+source:undefined}/></div>
  <Button type="submit">Join early access <ArrowRight size={16} aria-hidden="true"/></Button>
 </form>{error&&<p className="form-error" role="alert" id={'error-'+source}>{error}</p>}</div>;
}
export function Waitlist({access,close,returnFocus}:{access:Access|null;close:()=>void;returnFocus:RefObject<HTMLElement|null>}) {
 const [website,setWebsite]=useState(''), [email,setEmail]=useState(''), [count,setCount]=useState(''), [status,setStatus]=useState<'idle'|'loading'|'success'|'error'>('idle'), [error,setError]=useState('');
 const [invalid,setInvalid]=useState<'website'|'email'|'count'|null>(null);
 const fields={website:useRef<HTMLInputElement>(null),email:useRef<HTMLInputElement>(null),count:useRef<HTMLInputElement>(null)};
 function fieldError(field:keyof typeof fields,message:string){setInvalid(field);setError(message);setStatus('error');fields[field].current?.focus();}
 function clearField(field:keyof typeof fields){if(invalid===field){setInvalid(null);setError('');}}
 function fieldProps(field:keyof typeof fields){return {ref:fields[field],'aria-invalid':invalid===field||undefined,'aria-describedby':invalid===field?'waitlist-field-error':undefined};}
 const controller=useRef<AbortController|null>(null);
 useEffect(()=>{if(access){setWebsite(access.website||'');setInvalid(null);setStatus('idle');setError('');}else controller.current?.abort();},[access]);
 async function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault(); if(status==='loading')return;
  let url:string;
  try{url=normalizeWebsite(website);}catch(err){fieldError('website',(err as Error).message);return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())||email.length>254){fieldError('email','Enter a valid email address.');return;}
  if(count && (!/^\d+$/.test(count)||Number(count)<1||Number(count)>10000)){fieldError('count','Use a whole number between 1 and 10,000.');return;}
  if(!api){setError('The early-access waitlist is not accepting submissions yet. Nothing was sent.');setStatus('error');return;}
  const abort=new AbortController(); controller.current=abort;
  const timer=setTimeout(()=>abort.abort('timeout'),12000);
  setStatus('loading');setInvalid(null);setError('');
  try{
   const res=await fetch(api+'/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),website:url,...(count?{managedWebsites:Number(count)}:{}),source:access?.source,plan:access?.plan}),credentials:'omit',signal:abort.signal});
   if(!res.ok || !(await res.json()).ok){
    if(res.status===400)throw Error('Please check your email, public website URL and optional website count.');
    if(res.status===429)throw Error('Too many attempts. Please wait a moment before trying again.');
    throw Error('We couldn’t confirm your signup. Please try again.');
   }
   if(!abort.signal.aborted)setStatus('success');
  }catch(err){if(!abort.signal.aborted||abort.signal.reason==='timeout'){setError(abort.signal.reason==='timeout'?'The request took too long. Please try again.':(err instanceof TypeError?'Could not connect. Check your connection and try again.':(err as Error).message));setStatus('error');}}
  finally{clearTimeout(timer);}
 }
 return <Dialog.Root open={!!access} onOpenChange={value=>{if(!value){controller.current?.abort();close();}}}><Dialog.Portal>
  <Dialog.Overlay className="dialog-overlay"/>
  <Dialog.Content className="dialog" onCloseAutoFocus={e=>{e.preventDefault();returnFocus.current?.focus();}}>
   <Dialog.Close className="icon-button modal-close" aria-label="Close"><X size={21}/></Dialog.Close>
   {status==='success'?<><CheckCircle2 className="good" size={34}/><Dialog.Title>You're on the list.</Dialog.Title><Dialog.Description role="status">We’ve saved your request for early access. No scan was performed and no payment was taken.</Dialog.Description><Dialog.Close asChild><Button className="dialog-submit">Done</Button></Dialog.Close></>:
   <><span className="eyebrow"><span className="blue-dot"/> EARLY ACCESS</span><Dialog.Title>Get on the early-access list</Dialog.Title><Dialog.Description>{access?.source==='signin'?'Sign-in isn’t open yet. Join the list to hear when access opens.':'Live monitoring isn’t available yet. Save your website to request early access. We won’t visit it or submit a test.'}</Dialog.Description>
   {access?.plan&&<p className="plan-note">Plan interest: {access.plan.replace('-',' ')}</p>}
   <form className="dialog-form" onSubmit={submit} noValidate>
    <label>Email<input type="email" placeholder="you@example.com" autoComplete="email" value={email} {...fieldProps('email')} onChange={e=>{setEmail(e.target.value);clearField('email');}} required/></label>
    <label>Website URL<input inputMode="url" autoComplete="url" placeholder="example.com" value={website} {...fieldProps('website')} onChange={e=>{setWebsite(e.target.value);clearField('website');}} required/></label>
    <label>Managed websites <span>(optional)</span><input type="number" min="1" max="10000" inputMode="numeric" placeholder="e.g. 5" value={count} {...fieldProps('count')} onChange={e=>{setCount(e.target.value);clearField('count');}}/></label>
    {error&&<p className="form-error" id={invalid?'waitlist-field-error':undefined} role="alert">{error}</p>}
    {!api&&<p className="form-note">Live signups are not connected yet.</p>}
    <Button className="dialog-submit" type="submit" disabled={status==='loading'||!api}>{status==='loading'&&<LoaderCircle className="spinner" size={16}/>} {status==='loading'?'Saving your request…':'Join early access'}</Button>
    <p className="form-note">Your information is used to manage early access. <a href={base+'/privacy/'}>Privacy details</a>.</p>
   </form></>}
  </Dialog.Content>
 </Dialog.Portal></Dialog.Root>;
}
