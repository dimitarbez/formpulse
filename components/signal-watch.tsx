'use client';

import { useState } from 'react';
import { Check, CircleAlert, MailCheck, Radio } from 'lucide-react';
import { base } from '@/lib/config';

export function SignalWatch() {
  const [delivered, setDelivered] = useState(false);
  return <figure className="signal-watch" aria-labelledby="watch-caption">
    <figcaption id="watch-caption"><span><Radio size={16} aria-hidden="true"/> THE NIGHT WATCH</span><span>SIMULATED CHECK</span></figcaption>
    <div className="watch-sky" aria-hidden="true"><img src={base+'/observatory.svg'} alt="" width="560" height="290" fetchPriority="high"/><span className="sky-coordinate">RECEIVER / 01</span></div>
    <div className="watch-readout">
      <div className="watch-path" aria-label="Example message route"><span><Check/> Browser</span><i/><span><Check/> Form</span><i/><span className={delivered?'':'missed'}>{delivered?<Check/>:<CircleAlert/>} Inbox</span></div>
      <div className="watch-result" role="status"><span className={'watch-icon '+(delivered?'success':'')}>{delivered?<MailCheck/>:<CircleAlert/>}</span><div><strong>{delivered?'The message made it.':'Where did the inquiry go?'}</strong><p>{delivered?'The test email arrived in the example inbox.':'The form said “sent.” The test inbox stayed empty.'}</p></div></div>
      <div className="watch-switch" role="group" aria-label="Choose a simulated delivery outcome">
        <button type="button" aria-pressed={!delivered} onClick={()=>setDelivered(false)}>Missing email</button>
        <button type="button" aria-pressed={delivered} onClick={()=>setDelivered(true)}>Delivered email</button>
      </div>
    </div>
  </figure>;
}
