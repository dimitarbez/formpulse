'use client';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Activity, AlertTriangle, ArrowRight, Check, CheckCircle2, ChevronRight, CircleDot, Clock3, ExternalLink, FileText, Globe2, History, LayoutGrid, LockKeyhole, Play, RotateCcw, X } from 'lucide-react';
import { Button } from './ui/button';
const monitored=[
 {domain:'acme-dental.example',initial:'A',color:'teal',time:'2 min ago',latency:'860 ms',healthy:true},
 {domain:'studio-design.example',initial:'S',color:'purple',time:'5 min ago',latency:'1.2 s',healthy:true},
 {domain:'legal-group.example',initial:'L',color:'rose',time:'1 min ago',latency:'2.4 s',healthy:false},
 {domain:'property-hub.example',initial:'P',color:'blue',time:'8 min ago',latency:'910 ms',healthy:true},
];

const diagnostics=[['Open contact page','Passed'],['Fill required fields','Passed'],['Submit and verify','Failed'],['Verify email delivery','Not reached']];
export function Dashboard(){
 const [tab,setTab]=useState('Overview'),[selected,setSelected]=useState<number|null>(null),[phase,setPhase]=useState(-1);
 const reduced=useReducedMotion();
 useEffect(()=>{if(phase<0||phase>=3)return;const timeout=setTimeout(()=>setPhase(phase+1),reduced?300:1000);return()=>clearTimeout(timeout);},[phase,reduced]);
 const selectedSite=selected===null?null:monitored[selected];
 return <section id="demo" className="demo-section" aria-label="Interactive product demo">
 <div className="demo-shell">
 <div className="browser-bar"><div className="window-dots" aria-hidden="true"><i/><i/><i/></div><span className="browser-url"><LockKeyhole size={11}/> app.formlookout.example / overview</span><span className="demo-tag"><i/> Demo workspace</span></div>
 <div className="dashboard-grid">
 <aside className="dash-sidebar" aria-label="Demo navigation"><div className="workspace"><span className="workspace-icon">S</span><div><strong>Studio North</strong><small>Example workspace</small></div></div><div className="dash-group">WORKSPACE</div>
 {([{name:'Overview',icon:LayoutGrid},{name:'Monitors',icon:Globe2},{name:'Activity',icon:History}] as const).map(({name,icon:Icon})=><button type="button" className={tab===name?'dash-link active':'dash-link'} aria-pressed={tab===name} key={name} onClick={()=>{setTab(name);setSelected(null);}}><Icon size={15}/>{name}</button>)}
 <div className="sidebar-foot"><span className="avatar">FL</span><div><strong>FormLookout Demo</strong><small>Sample data only</small></div></div>
 </aside>
 <div className="dash-main">
 {!selectedSite?<><div className="dash-head"><div><div className="dash-kicker"><Activity size={13}/> CONTACT FORM MONITORING</div><h3>{tab==='Overview'?'Monitoring overview':tab==='Monitors'?'Website monitors':'Recent activity'}</h3></div><span className="dash-range"><Clock3 size={13}/> Last 30 days</span></div>
 {tab==='Overview'&&<><div className="metrics">{[['Monitored forms','24','neutral'],['Healthy forms','23','green'],['Failing forms','1','red'],['Successful checks','99.8%','neutral']].map(([label,value,tone])=><div className="metric" key={label}><span className={'metric-icon '+tone}>{tone==='green'?<CheckCircle2 size={14}/>:tone==='red'?<AlertTriangle size={14}/>:<Activity size={14}/>}</span><div><small>{label}</small><strong>{value}</strong></div></div>)}</div>
 <div className="timeline"><div className="timeline-top"><strong>Check history</strong><span><i className="green-dot"/> Passed <i className="red-dot"/> Failed</span></div><div role="img" aria-label="Simulated check history: mostly successful with one incident." className="bars">{Array.from({length:54},(_,i)=><span key={i} style={{height:(64+(i*17%34))+'%'}} className={i===41?'bad-bar':i===40||i===42?'warn-bar':''}/>)}</div><div className="timeline-scale"><span>30 days ago</span><span>Today</span></div></div></>}
 {tab!=='Activity'?<div className="monitor-panel"><div className="monitor-header"><strong>Website monitors</strong><span>Sample of 24</span></div><div className="monitor-cols" aria-hidden="true"><span>Website</span><span>Status</span><span>Last checked</span><span>Response</span><span/></div>
 {monitored.map((item,index)=><button type="button" className={'monitor-row'+(!item.healthy?' row-failed':'')} key={item.domain} onClick={()=>setSelected(index)}><span className="monitor-domain"><span className={'favicon '+item.color}>{item.initial}</span><span>{item.domain}</span></span><span className={'health '+(item.healthy?'good':'bad')}><i/>{item.healthy?'Healthy':'Failed'}</span><span className="monitor-time">{item.time}</span><span className="monitor-latency">{item.latency}</span><ChevronRight size={14} className="row-chevron"/></button>)}
 </div>:<div className="activity-list">{monitored.map((item,i)=><button type="button" key={item.domain} onClick={()=>setSelected(i)}><span className={item.healthy?'good':'bad'}>{item.healthy?<CheckCircle2 size={18}/>:<AlertTriangle size={18}/>}</span><span><strong>{item.healthy?'Test submission verified':'Submission failed'}</strong><small>{item.domain}</small></span><time>{item.time}</time><ChevronRight size={14}/></button>)}</div>}
 {tab==='Overview'&&<div className="activity-peek"><History size={14}/><span>Recent activity</span><button type="button" onClick={()=>setTab('Activity')}>View activity <ChevronRight size={13}/></button></div>}
 </>:<div className="incident"><div className="incident-nav"><span>Monitors <ChevronRight size={13}/> {selectedSite.domain}</span><button className="icon-button" type="button" aria-label="Close monitor details" onClick={()=>setSelected(null)}><X size={18}/></button></div>
 <div className="incident-heading"><span className={'health '+(selectedSite.healthy?'good':'bad')}><i/>{selectedSite.healthy?'Healthy':'Failed'}</span><h3>{selectedSite.healthy?'Submission verified':'Contact form submission failed'}</h3><p>{selectedSite.healthy?'The demo browser received a confirmation after submitting the sample form.':'The page loaded, but the demo form returned an error instead of a confirmation.'}</p></div>
 {!selectedSite.healthy&&<aside className="incident-mail"><small>EXAMPLE NOTIFICATION · EMAIL</small><strong>Form failed: legal-group.example/contact</strong><p>Submit returned HTTP 500. The delivery check wasn’t reached. Open the attached screenshot and failed step below.</p></aside>}<div className="incident-columns"><div className="screenshot"><div><i/><i/><i/><span>Simulated screenshot</span></div><section><small>CONTACT US</small><b>How can we help?</b><span className="shot-line"/><span className="shot-line short"/><span className={selectedSite.healthy?'good':'bad'}>{selectedSite.healthy?'Message received':'Could not send your message.'}</span></section></div>
 <div className="diagnostics"><strong>Browser test steps</strong>{diagnostics.map(([label,result],i)=><div key={label}><span>{i+1}. {label}</span><b className={selectedSite.healthy||result==='Passed'?'good':result==='Failed'?'bad':''}>{selectedSite.healthy?'Passed':result}</b></div>)}<p>Last successful test: {selectedSite.healthy?selectedSite.time:'Yesterday, 09:14 UTC'}</p>{!selectedSite.healthy&&<code>POST /contact · HTTP 500<br/>No confirmation; email check skipped.</code>}</div></div>
 </div>}
 </div></div></div>
 <div className="demo-under"><span><CircleDot size={14}/> Simulated data. No real website is tested.</span><button type="button" onClick={()=>{setSelected(2);document.getElementById('demo')?.scrollIntoView({block:'start'});}}>Inspect the sample failure <ArrowRight size={14}/></button></div>
 <div className="run-demo">
 <div className="run-copy"><span className="eyebrow"><span className="blue-dot"/> BROWSER REPLAY</span><h3>Watch a check run.</h3><p>See the path from opening the contact page to verifying its response. This replay stays entirely in your browser.</p><Button variant="outline" type="button" onClick={()=>setPhase(0)} disabled={phase>=0&&phase<3}>{phase===3?<RotateCcw size={15}/>:<Play size={15}/>} {phase===3?'Replay check':phase>=0?'Running demo…':'Run simulated check'}</Button></div>
 <div className="run-preview"><div className="replay-address"><Globe2 size={13}/> acme-dental.example/contact</div><div className="replay-body"><div className="replay-form"><b>Contact us</b><span className="replay-field">{phase>=1?'FormLookout Test':'Name'}</span><span className="replay-field">{phase>=1?'Simulated monitoring check':'Message'}</span><span className="replay-send">{phase>=2?'Submitted':'Send message'}</span></div><div className="replay-steps" aria-live="polite">{['Open contact page','Complete form fields','Submit the form','Verify confirmation'].map((name,i)=><div key={name} className={phase>=i?'step-done':''}>{phase>=i?<Check size={14}/>:<span/>}{name}</div>)}{phase===3&&<motion.div initial={reduced?false:{opacity:0}} animate={{opacity:1}} className="replay-success"><CheckCircle2 size={14}/> Demo check passed</motion.div>}</div></div></div></div>
 </section>;
}
