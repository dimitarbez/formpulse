/* Pip, an original Atlantic puffin drawn for the FormLookout field guide. */
type Pose = 'watch'|'signal'|'deliver'|'listen';
export function Lookout({pose='watch',className=''}:{pose?:Pose;className?:string}) {
 const ink='#203e32',paper='#fffcdf',orange='#ee7548',green='#78ae81';
 return <svg className={'pip '+className} viewBox="0 0 210 220" aria-hidden="true" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
 <ellipse cx="104" cy="207" rx="61" ry="6" fill="#b7c5a2" stroke="none"/>
 <path d="M83 179l-5 19-19 6c-5 5 10 6 16 3 7 2 13 0 16-5l7-17m21-5 4 20 20 4c10 5-3 8-15 5-11 4-19-1-20-9l-3-15" fill={orange}/>
 <path d="M53 130c0-35 16-73 54-80 42-8 65 23 59 61-2 15-4 29-10 45-8 23-27 38-59 39-20 1-37-7-51-18l-20 4 17-24Z" fill={ink}/>
 <path d="M86 92c1-23 19-38 41-32 14-5 29 0 34 15 5 14-1 29-8 39-4 6-4 13-2 27 5 26-15 47-41 46-26-1-34-15-32-37 2-18 9-34 8-58Z" fill={paper} strokeWidth="2.5"/>
 <path d="M141 85q24-7 47 13-12 16-44 14l-11-12Z" fill={orange}/><path d="m161 85-6 21m17-16-4 11" stroke="#713e2b" strokeWidth="2.5"/>
 <path d="M68 117q-17 0-23 30l-11 19q24 0 39-23" fill="#315541"/><path d="m48 157 10-11m5 1 7-7" stroke="#8fa78b" strokeWidth="2"/>
 <path d="M79 61q1-25 25-35-6-8 1-12 8-5 14 3 22-3 34 16l7 16" fill={green}/><path d="M88 48q4-14 15-19m5 15q3-15 9-19m9 18q1-13-1-20" strokeWidth="2.2"/>
 <path d="M75 58q35-24 82-18l7 13q-45-1-84 20Z" fill="#c1db99"/><path d="m88 56 3 7m10-12 3 8m10-11 2 7m11-10 1 8m11-8 1 6" strokeWidth="2"/>
 <path d="M78 111q15 9 36 12l-6 11q-24-3-36-13Z" fill={orange}/><path d="m83 127-9 20 10-4 6 7 10-20" fill={orange}/>
 {pose==='listen'?<path d="M128 83q7 6 13-1" strokeWidth="4"/>:<><ellipse cx="134" cy="82" rx="4.5" ry="6" fill={ink} stroke="none"/><circle cx="135" cy="80" r="1.2" fill="white" stroke="none"/></>}
 {pose==='watch'?<g transform="rotate(-9 145 109)"><path d="M124 97h22l5-8 22 1 10 25h-28l-7-6h-24Z" fill="#49735c"/><ellipse cx="175" cy="103" rx="10" ry="15" fill="#d2ead1"/><ellipse cx="175" cy="103" rx="5.5" ry="9" fill="#7bab9f"/><ellipse cx="145" cy="107" rx="9" ry="13" fill="#d2ead1"/><ellipse cx="145" cy="107" rx="4.5" ry="7.5" fill="#7bab9f"/><path d="M88 149q11-31 39-39l6 10q-18 27-39 32Z" fill={ink}/></g>:pose==='signal'?<><path d="M138 141 162 57" strokeWidth="5"/><path d="m162 57 32 5-17 24-22-5Z" fill={orange}/><path d="M93 149q9-22 38-27 12-2 8 7-10 16-40 23" fill={ink}/></>:pose==='deliver'?<><g transform="rotate(-12 135 133)"><rect x="106" y="114" width="62" height="40" rx="4" fill="#ffdc79"/><path d="m109 118 28 22 27-22" strokeWidth="2.6"/><path d="m109 151 18-15m36 15-17-15" strokeWidth="2"/></g><path d="M94 155q10-23 33-20 5 5-5 12l-19 13" fill={ink}/></>:<path d="M92 150q8-30 30-36-6 32-30 36Z" fill={ink}/>}
 </svg>;
}
export function Postmark(){return <svg className="postmark" viewBox="0 0 118 66" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.8"><circle cx="36" cy="33" r="28"/><circle cx="36" cy="33" r="23" strokeDasharray="2 3"/>{[18,28,38,48].map(y=><path key={y} d={'M65 '+y+'q12 -7 25 0t24 0'}/>)}</g><text x="36" y="35" dominantBaseline="middle" textAnchor="middle" fill="currentColor" fontFamily="monospace" fontSize="8.4" fontWeight="bold">ON WATCH</text></svg>;}
export function InkArrow(){return <svg className="ink-arrow" width="60" height="27" viewBox="0 0 60 27" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 4q21 29 49 10m-13 0 15-3-6 12"/></svg>;}

