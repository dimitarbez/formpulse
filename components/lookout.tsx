/* Pip is a cut-paper mark: an ink silhouette, two paper cutouts and signal orange.
   The poses share a scale and colors, but each is drawn around the action. */
type Pose = 'watch'|'signal'|'deliver'|'listen';
const ink='#213c31',cream='#fff1ce',orange='#df713c',fern='#61815d';
export function Lookout({pose='watch',className=''}:{pose?:Pose;className?:string}) {
 return <svg className={'pip '+className} viewBox="0 0 208 208" data-pose={pose} aria-hidden="true" focusable="false" fill="none">
 {pose==='watch'?<g>
  <path fill={orange} d="M91 177h15l-1 15 23 5v6H72l1-6 18-8Zm34 2 14-2 5 14 24 6-1 6h-36Z"/>
  <path fill={ink} d="M24 180c20-17 23-50 39-75 10-16 25-23 38-36 10-10 21-16 36-13 14 2 26 13 31 26l-3 21c-7 12-12 27-15 41-6 29-26 49-55 49-18 0-33-7-43-18l-28 5Z"/>
  <path fill={cream} d="M123 96c10-7 24-5 32 1-8 9-13 20-16 31-5 19-16 46-44 50-13 2-26-2-32-9 13-7 22-15 38-34 11-13 14-31 22-39Z"/>
  <path fill={fern} d="M97 73c4-15 12-28 27-31 17-5 32 1 40 16l14 4 2 7-74 12Z"/>
  <path fill={orange} d="m154 100 26 3 13 12-34 2-10-9Z"/>
  <path fill={ink} d="m133 83 46-13 10 3c8 4 10 16 3 23l-48 13-11-15Z"/>
  <path fill={fern} d="m141 85 33-10 5 5-33 10Z"/>
  <ellipse cx="161" cy="93" rx="9.5" ry="11.5" transform="rotate(12 161 93)" fill={cream}/>
  <ellipse cx="183" cy="85" rx="9.5" ry="11.5" transform="rotate(12 183 85)" fill={cream}/>
  <ellipse cx="161" cy="93" rx="5" ry="6.8" fill={fern}/>
  <ellipse cx="183" cy="85" rx="5" ry="6.8" fill={fern}/>
  <path fill={ink} d="M76 160c12-19 32-30 72-64l6 10c-14 25-39 54-73 61Z"/>
 </g>:pose==='signal'?<g>
  <path fill={ink} d="m137 157 38-116 5 1-36 118Z"/>
  <path fill={orange} d="m177 40 28 7-9 25-27-10Z"/>
  <path fill={orange} d="m83 175 12 6-7 14 17 4v5H57l1-6 18-7Zm22 1 12-1 7 18 22 4v7h-40Z"/>
  <path fill={ink} d="M24 183c21-31 23-55 28-82 5-27 22-49 47-54 22-5 43 6 53 29 10 22-4 44-11 70-8 29-31 46-59 45-16-1-25-6-34-15Z"/>
  <path fill={cream} d="M109 75c19-1 29 15 28 31-3 12-9 21-11 31-5 22-16 40-37 41-11 1-20-3-26-9 17-12 26-33 26-58 0-15 5-34 20-36Z"/>
  <path fill={fern} d="M67 64c3-16 17-29 33-34 15-4 31 0 42 13l12 2 3 6-80 20Z"/>
  <path fill={orange} d="m131 91 26-10 18 6-33 15-11-4Z"/>
  <circle cx="123" cy="87" r="3.8" fill={ink}/>
  <path fill={ink} d="M76 153c12-22 24-22 45-26 9-2 18-5 32-13l6 4c-3 17-22 26-37 34-14 7-29 9-46 1Z"/>
 </g>:pose==='deliver'?<g>
  <path fill={orange} d="m89 172 12 3-20 24-28 4-2-6 24-8Zm26 0 13-4 3 20 24 7-1 6h-36Z"/>
  <path fill={ink} d="M18 172c22-15 30-47 48-65 14-14 34-17 42-29 11-17 34-24 51-13 21 13 19 36 6 52-20 25-24 39-38 54-21 21-48 15-65 0l-44 1Z"/>
  <path fill={cream} d="M125 92c13-12 30-10 41-1 0 12-7 22-15 32-15 23-22 43-47 50-15 3-32-3-40-14 20-9 37-22 47-43Z"/>
  <path fill={fern} d="M106 78c5-15 13-27 29-31 16-4 31 1 39 14l12 4-2 7-68 13Z"/>
  <path fill={orange} d="m160 102 23 1 21 13-39 0-10-7Z"/>
  <circle cx="158" cy="97" r="3.7" fill={ink}/>
  <g transform="rotate(-13 145 139)"><rect x="113" y="119" width="62" height="39" rx="2" fill={orange} stroke={ink} strokeWidth="3"/><path d="m115 122 29 21 29-21" stroke={ink} strokeWidth="2.4"/></g>
  <path fill={ink} d="M69 154c14-19 32-20 57-16l2 8c-21 13-43 16-59 8Z"/>
 </g>:<g>
  <path fill={orange} d="m82 178 13 2-6 16 16 2v6H59l1-6 17-7Zm30 1 11-4 6 18 23 4v7h-36Z"/>
  <path fill={ink} d="M29 180c14-18 20-55 24-77 5-30 23-50 49-52 25-2 46 12 53 33 7 22-9 37-13 61-6 32-33 50-60 46-15-2-24-7-30-12Z"/>
  <path fill={cream} d="M105 79c18-8 38 3 41 17 2 10-6 22-12 30-7 25-18 45-42 50-12 2-24-3-30-11 16-8 22-23 26-44 3-20 4-35 17-42Z"/>
  <path fill={fern} d="M66 65c5-17 18-30 34-33 16-3 30 2 39 16l13 4 1 7-77 13Z"/>
  <path fill={orange} d="m133 96 28-5 16 10-39 9-9-7Z"/>
  <path stroke={ink} strokeWidth="3.8" strokeLinecap="round" d="M115 94q5-5 10-2"/>
  <path fill={ink} d="M56 153c9-10 16-13 35-17 8 0 12 3 12 8-7 18-32 21-47 9Z"/>
 </g>}
 </svg>;
}
export function Postmark(){return <svg className="postmark" viewBox="0 0 118 66" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.8"><circle cx="36" cy="33" r="28"/><circle cx="36" cy="33" r="23" strokeDasharray="2 3"/>{[18,28,38,48].map(y=><path key={y} d={'M65 '+y+'q12 -7 25 0t24 0'}/>)}</g><text x="36" y="35" dominantBaseline="middle" textAnchor="middle" fill="currentColor" fontFamily="monospace" fontSize="8.4" fontWeight="bold">ON WATCH</text></svg>;}
export function InkArrow(){return <svg className="ink-arrow" width="60" height="27" viewBox="0 0 60 27" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 4q21 29 49 10m-13 0 15-3-6 12"/></svg>;}

