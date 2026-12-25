import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { base, siteUrl } from '@/lib/config';
import './globals.css';
import './night-shift.css';
const title = 'FormLookout — Catch broken contact forms';
const description = 'Your site is up. Your inbox says otherwise. Explore FormLookout, automated contact form monitoring for agencies and website owners.';
export const metadata: Metadata = {
 metadataBase: new URL(siteUrl + '/'), title, description,
 alternates: { canonical: siteUrl + '/' },
 openGraph: { title, description, siteName:'FormLookout', type:'website', url:siteUrl+'/', images:[{url:siteUrl+'/social.png?v=signal-room',width:1200,height:630,alt:'FormLookout: contact form monitoring, shown with a simulated failed submission.'}]},
 twitter: { card:'summary_large_image',title,description,images:[siteUrl+'/social.png?v=signal-room'] },
 icons: { icon: base+'/logo.svg' },
};
export const viewport: Viewport = { themeColor: '#151523', width: 'device-width', initialScale: 1 };
export default function Layout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en" className={GeistSans.variable}><body>{children}</body></html>;
}
