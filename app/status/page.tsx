import type {Metadata} from 'next';
import { Info } from '@/components/info';
import { siteUrl,api } from '@/lib/config';
export const metadata:Metadata={title:'System status · FormLookout',description:'What is and is not available in FormLookout early access.',alternates:{canonical:siteUrl+'/status/'},openGraph:{url:siteUrl+'/status/'}};
export default function Status(){return <Info title="System status"><p>This is an early-access preview, not a live monitoring service.</p><dl className="status-list"><div><dt>Interactive demo</dt><dd>Available · simulated data</dd></div><div><dt>Waitlist</dt><dd>{api?'Configured · submit via the early-access form':'Not connected yet'}</dd></div><div><dt>Live monitoring</dt><dd>Not launched</dd></div></dl></Info>;}
