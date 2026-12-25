import type {Metadata} from 'next';
import { Info } from '@/components/info';
import { base,contact,siteUrl } from '@/lib/config';
export const metadata:Metadata={title:'Contact · FormLookout',description:'Get in touch with FormLookout.',alternates:{canonical:siteUrl+'/contact/'},openGraph:{url:siteUrl+'/contact/'}};
export default function Contact(){return <Info title="Contact FormLookout">{contact?<p>For support, partnerships or waitlist questions, email <a href={'mailto:'+contact}>{contact}</a>.</p>:<p>For project feedback, use the <a href="https://github.com/dimitarbez/formpulse/issues">GitHub issue tracker</a>. For a private waitlist data request, do not post your email or other personal details publicly; a support address will be listed when signups open.</p>}<p>To request an invitation, head to <a href={base+'/#early-access'}>early access</a>.</p></Info>;}
