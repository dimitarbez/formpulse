'use client';
import { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, BadgeCheck, Check, CheckCircle2, CircleHelp, Globe2, Menu, Radio, ShieldCheck, SquareActivity, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Brand } from './brand';
import { Dashboard } from './dashboard';
import { SignalWatch } from './signal-watch';
import { Platforms } from './visuals';
import {Lookout,Postmark} from './lookout';
import {Problem,Guide,Tools,CaseIntro,Audience} from './field-stories';
import { Button } from './ui/button';
import { AccordionRoot,AccordionItem,AccordionTrigger,AccordionContent } from './ui/accordion';
import { faqs,plans } from '@/lib/content';
import { base } from '@/lib/config';
import { Waitlist, UrlForm, track, type Access } from './waitlist';
const nav=[['How it works','#how-it-works'],['Features','#features'],['Pricing','#pricing'],['FAQ','#faq']];
const money=(n:number,dec=0)=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:dec,maximumFractionDigits:dec}).format(n);
function SectionHeader({label,title,description}:{label:string,title:string,description?:string}) {return <header className="section-header"><span className="eyebrow">{label}</span><h2>{title}</h2>{description&&<p>{description}</p>}</header>;}
function Calculator(){
 const [input,setInput]=useState(['30','20','500','7']);
 const reduced=useReducedMotion();
 const numbers=input.map(s=>Number(s)||0);
 const loss=numbers[0]/30*numbers[3]*numbers[1]/100*numbers[2];
 const entries=[['Monthly inquiries','',100000],['Lead-to-customer conversion','%',100],['Average customer value','€',1000000],['Days form is broken','days',30]] as const;
 return <section className="section container" id="calculator"><SectionHeader label="THE POCKET CALCULATOR" title="How much could a broken form cost you?" description="Put your own numbers into this illustrative estimate."/>
 <div className="calculator"><div className="calc-inputs">{entries.map(([label,unit,max],i)=><label key={label} htmlFor={'calc-'+i}>{label}<div><input id={'calc-'+i} type="number" inputMode="decimal" min="0" max={max} step="any" value={input[i]} onChange={e=>{const v=e.target.value;setInput(prev=>prev.map((x,j)=>i!==j?x:v===''?'':String(Math.min(max,Math.max(0,Number(v)||0)))));}}/>{unit&&<span>{unit}</span>}</div></label>)}</div><div className="calc-result"><span className="eyebrow">POTENTIAL LOST REVENUE</span><div className="calc-money" aria-live="polite"><motion.span key={loss} initial={reduced?false:{y:3}} animate={{y:0}} transition={{duration:.18}}>{money(loss,Number.isInteger(loss)?0:2)}</motion.span></div><p>Estimated over <b>{numbers[3]} {numbers[3]===1?'day':'days'}</b> of downtime.</p><div className="calc-compare"><span>Proposed Professional plan</span><strong>€19 / month</strong></div><small>Illustrative estimate, not a prediction. Assumes a 30-day month and a full loss of inquiries during the outage.</small></div></div></section>;
}
export default function Landing(){
 const [access,setAccess]=useState<Access|null>(null), [menu,setMenu]=useState(false),[annual,setAnnual]=useState(false);
 const lastFocus=useRef<HTMLElement|null>(null);
 function openAccess(data:Access){if(document.activeElement instanceof HTMLElement){lastFocus.current=document.activeElement; if(lastFocus.current.closest('.mobile-menu'))lastFocus.current=document.getElementById('menu-toggle');} track(data.plan?'pricing_interest':'cta_click',data);setMenu(false);setAccess(data);}
 return <><a className="skip" href="#main">Skip to content</a>
 <div id="top" aria-hidden="true"/><header className="site-nav"><div className="navbar container"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label,href])=><a href={href} key={href}>{label}</a>)}</nav><div className="nav-actions"><Button variant="ghost" className="signin" onClick={()=>openAccess({source:'signin'})}>Sign in</Button><Button onClick={()=>openAccess({source:'nav'})}>Join early access</Button></div><button className="mini-join" type="button" onClick={()=>openAccess({source:'nav'})}>Join waitlist</button><button id="menu-toggle" type="button" className="icon-button mobile-trigger" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
 {menu&&<nav id="mobile-nav" className="mobile-menu" aria-label="Mobile navigation" onKeyDown={e=>{if(e.key==='Escape'){setMenu(false);document.getElementById('menu-toggle')?.focus();}}}>{nav.map(([label,href])=><a href={href} key={href} onClick={()=>{setMenu(false);requestAnimationFrame(()=>document.querySelector<HTMLElement>(href)?.focus());}}>{label}</a>)}<Button variant="ghost" onClick={()=>openAccess({source:'signin'})}>Sign in</Button><Button onClick={()=>openAccess({source:'nav'})}>Join early access</Button></nav>}</header>
 <main id="main"><div className="hero-zone"><div className="container"><section className="hero" aria-labelledby="hero-title"><div className="hero-copy"><span className="rubric"><i className="post-rule"/> CONTACT FORM MONITORING</span><h1 id="hero-title">Don’t let good leads <em>go missing.<svg aria-hidden="true" viewBox="0 0 300 18" preserveAspectRatio="none"><path d="M4 12Q150 1 294 8M24 15q100-7 228-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4"/></svg></em></h1><p>A customer hits <strong>Send</strong>. Did their message arrive? We’re building FormLookout to test your contact forms and alert you when an inquiry goes missing.</p><UrlForm source="hero" onAccess={openAccess}/>
 <div className="hero-notes"><p>Free to join · No credit card required</p><p>Early access only. Live checks haven’t launched.</p></div>
 <a className="demo-link" href="#demo" onClick={()=>track('cta_click',{source:'demo'})}>Explore the interactive demo <ArrowDown size={15}/></a></div>
 <SignalWatch/></section></div></div>
 <Problem/><Guide/><Tools/><div className="case-zone"><div className="container"><CaseIntro/><Dashboard/></div></div><Audience/>
 <Calculator/>
 <section className="section section-soft compact"><div className="container"><SectionHeader label="COMPATIBILITY ROADMAP" title="Made for the forms you already use." description="These are intended targets. No platform integration is verified yet; compatibility depends on the form and its protection settings."/><Platforms/></div></section>
 <section className="section container" id="pricing" tabIndex={-1}><SectionHeader label="FIELD RATES / PROPOSED PRICING" title="One form or a whole portfolio." description="Plans for a single website or an entire client portfolio. No payments are taken during early access."/>
 <div className="pricing-controls"><div className="billing-toggle" role="group" aria-label="Billing period"><button type="button" aria-pressed={!annual} onClick={()=>setAnnual(false)}>Monthly</button><button type="button" aria-pressed={annual} onClick={()=>setAnnual(true)}>Annual <span>2 months free</span></button></div></div>
 <div className="pricing-grid">{plans.map(plan=><article key={plan.id} className={'price-card '+(plan.id==='professional'?'recommended':'')}><div className="plan-top"><span className={plan.id==='professional'?'recommended-label':'plan-category'}>{plan.id==='professional'?'Recommended':'Plan'}</span><h3>{plan.name}</h3><p>{plan.sub}</p></div><div className="price"><strong>{money(annual?plan.price*10/12:plan.price,annual&&plan.price>0?2:0)}</strong><span> / mo</span></div><p className="billed">{plan.price===0?'Always €0':annual?money(plan.price*10)+' billed annually':'Billed monthly'}</p><Button variant={plan.id==='professional'?'default':'outline'} className="plan-cta" onClick={()=>openAccess({source:'pricing',plan:plan.id})}>Join early access <ArrowRight size={14}/></Button><ul>{plan.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul></article>)}</div>
 </section>
 <section className="section faq-section section-soft" id="faq" tabIndex={-1}><div className="container faq-grid"><div className="faq-intro"><SectionHeader label="ASK THE LOOKOUT" title="Good questions." description="A few practical details before you join."/><Lookout pose="listen"/></div><AccordionRoot type="single" collapsible className="faq-list">{faqs.map(([q,a],i)=><AccordionItem className="faq-item" key={q} value={'q'+i}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>)}</AccordionRoot></div></section>
 <section className="final-cta" id="early-access"><div className="container final-grid"><div><span className="rubric">POST FROM THE LOOKOUT</span><h2>Give your inbox<br/>a lookout.</h2><p>Join the early-access list. We’ll let you know when monitoring opens.</p><Lookout pose="deliver"/></div><div><UrlForm source="final" onAccess={openAccess}/><span className="final-note">Request early access. No scan or payment today.</span></div></div></section>
 </main>
 <footer className="site-footer"><div className="container"><div className="footer-grid"><div><Brand/><p>Contact form monitoring for people who can’t afford to miss a lead.</p></div><div><h3>Product</h3><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#demo">Interactive demo</a></div><div><h3>Resources</h3><a href="#how-it-works">How it works</a><a href="#calculator">ROI calculator</a><a href="#faq">FAQ</a></div><div><h3>Company</h3><a href="#early-access">Early access</a><a href={base+'/contact/'}>Contact</a><a href={base+'/status/'}>System status</a></div><div><h3>Legal</h3><a href={base+'/privacy/'}>Privacy policy</a><a href={base+'/terms/'}>Terms of service</a></div></div><div className="footer-base"><Postmark/><span>© {new Date().getUTCFullYear()} FormLookout</span><span><i className="blue-dot"/> Pre-launch preview</span></div></div></footer>
 <Waitlist access={access} close={()=>setAccess(null)} returnFocus={lastFocus}/>
 </>;
}
