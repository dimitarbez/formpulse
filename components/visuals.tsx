import { Activity, ArrowRight, Bell, Braces, CalendarClock, Check, CheckCircle2, ChevronRight, Clock, FileBarChart2, Globe2, Layers3, Mail, Monitor, Plus, ScanLine, Webhook } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
const walkthrough=[
 {title:'Add your website',text:'Enter your website URL and verify that you have permission to monitor it.',type:'site'},
 {title:'Configure your form',text:'Discover your forms, choose the fields to fill and define what a successful test looks like.',type:'form'},
 {title:'Stay informed',text:'Get an alert when a scheduled check fails, with context to help you fix it.',type:'alert'},
];
export function Walkthrough(){return <div className="walk-grid">{walkthrough.map((step,i)=><article key={step.title} className="walk-card"><div className="walk-art">
 {step.type==='site'?<div className="mini-window"><div className="mini-title"><Globe2 size={15}/> Add a website</div><div className="mini-input">acme-dental.example</div><div className="mini-success"><CheckCircle2 size={14}/> Ownership verified</div></div>:step.type==='form'?<div className="mini-window"><div className="mini-title"><Monitor size={15}/> Discovered forms</div><div className="mini-input mini-selected"><span><Check size={12}/></span> Contact us <ChevronRight size={13}/></div><div className="mini-input muted">Newsletter</div></div>:<div className="mini-window"><div className="mini-title"><Bell size={15}/> Incident notification</div><div className="mini-input mini-error"><i className="red-dot"/> Submission failed</div><div className="mini-info">Screenshot and test steps attached</div></div>}
 </div><div className="walk-text"><span className="step-number">0{i+1}</span><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>;}
const features:{id:string;name:string;text:string;icon:LucideIcon}[]=[
 {id:'browser',name:'Real browser testing',text:'Follow the same path as a visitor, from the first page load to the final submit.',icon:Monitor},
 {id:'mail',name:'Email delivery verification',text:'Distinguish a successful submission from a message that actually reached its destination.',icon:Mail},
 {id:'alerts',name:'Failure alerts',text:'Send the incident to the right place through email, Slack or webhooks.',icon:Bell},
 {id:'diagnostics',name:'Screenshot diagnostics',text:'See the page and the precise step where the test failed.',icon:ScanLine},
 {id:'history',name:'Monitoring history',text:'See trends and revisit past incidents without digging through logs.',icon:Activity},
 {id:'agency',name:'Agency dashboard',text:'Keep client sites and their health in one workspace.',icon:Layers3},
 {id:'schedule',name:'Scheduled testing',text:'Choose a recurring check interval for each website.',icon:CalendarClock},
 {id:'reports',name:'Client reports',text:'Show clients what was checked and what happened.',icon:FileBarChart2},
];
function Preview({id}:{id:string}){
 switch(id){
 case 'browser':return <div className="feature-preview mini-browser"><span className="mini-browser-top"><i/><i/><i/> <span>acme-dental.example/contact</span></span><div className="browser-demo-grid"><div><strong>Contact form</strong><span className="mini-input">FormLookout Test</span><span className="mini-input">This is a monitoring check.</span></div><div className="feature-checks"><span><Check size={13}/> Page loaded</span><span><Check size={13}/> Fields filled</span><span><Check size={13}/> Confirmation found</span></div></div></div>;
 case 'mail':return <div className="feature-preview mail-visual"><div><Mail size={17}/><span>Test message</span></div><ArrowRight size={17}/><div><CheckCircle2 size={17}/><span>Inbox verified</span></div></div>;
 case 'alerts':return <div className="feature-preview pill-preview"><span><Mail size={14}/> Email</span><span><span className="slack-symbol">#</span> Slack</span><span><Webhook size={14}/> Webhook</span></div>;
 case 'diagnostics':return <div className="feature-preview code-preview"><span><i className="red-dot"/> SUBMISSION STEP</span><code>POST /contact <strong>500</strong></code><small>Screenshot attached</small></div>;
 case 'history':return <div className="feature-preview history-preview" aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} style={{height:(23+(i*19%29))+'px'}} className={i===14?'red':''}/>)}</div>;
 case 'agency':return <div className="feature-preview agency-preview"><span><span className="favicon teal">A</span> Acme Dental <i className="green-dot"/></span><span><span className="favicon purple">S</span> Studio Design <i className="green-dot"/></span></div>;
 case 'schedule':return <div className="feature-preview pill-preview"><span><Clock size={14}/> Daily</span><span>09:00 UTC</span><span><Plus size={14}/> Interval</span></div>;
 default:return <div className="feature-preview report-preview"><FileBarChart2 size={24}/><div><b>Monthly monitoring</b><small>Client report · PDF preview</small></div></div>;
 }
}
export function FeatureGrid(){return <div className="feature-grid">{features.map(({id,name,text,icon:Icon})=><article key={id} className={'feature-card feature-'+id}><div className="feature-top"><span><Icon size={18}/></span><h3>{name}</h3></div><p>{text}</p><Preview id={id}/></article>)}</div>;}
const platforms=[['W','WordPress','wp'],['7','Contact Form 7','cf'],['E','Elementor','el'],['WF','WPForms','wpf'],['G','Gravity Forms','gf'],['W','Webflow','web'],['<>','Custom HTML','html']];
export function Platforms(){return <div className="platform-grid">{platforms.map(([mark,name,style])=><div key={name}><span className={'platform-mark '+style} aria-hidden="true">{style==='html'?<Braces size={19}/>:mark}</span><strong>{name}</strong></div>)}</div>;}
