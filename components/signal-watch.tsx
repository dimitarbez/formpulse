'use client';
import {useState} from 'react';
import {Lookout,InkArrow} from './lookout';
export function SignalWatch(){
 const [delivered,setDelivered]=useState(false);
 return <figure className="dispatch" aria-label="The dispatch desk: simulated delivery check">
 <figcaption><span>Dispatch desk <b>/</b> No. 001</span><span>SIMULATED CHECK</span></figcaption>
 <div className="dispatch-stage"><div className="desk-lines" aria-hidden="true"/><div className="form-slip"><small>FIELD COPY · WEBSITE</small><strong>New inquiry</strong><span className="slip-line"/><span className="slip-line small"/><span className="sent-mark">✓ &nbsp; Form submitted</span></div><div className="pip-hero"><Lookout pose={delivered?'deliver':'watch'}/></div><span className="art-note" aria-hidden="true">Pip, on lookout <InkArrow/></span></div>
 <div className="delivery-readout" role="status"><span className={'delivery-stamp '+(delivered?'yes':'')}>{delivered?'✓':'!'}</span><div><small>{delivered?'DELIVERY RECEIPT':'EXAMPLE ALERT'}</small><strong>{delivered?'The message made it.':'Nobody got the message.'}</strong><p>{delivered?'The test email arrived in the example inbox.':'The form said “sent.” The test inbox stayed empty.'}</p></div></div>
 <div className="delivery-controls" role="group" aria-label="Choose a simulated delivery outcome"><button type="button" aria-pressed={!delivered} onClick={()=>setDelivered(false)}>Missing email</button><button type="button" aria-pressed={delivered} onClick={()=>setDelivered(true)}>Delivered email</button></div></figure>
}
