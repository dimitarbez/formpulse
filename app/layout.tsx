import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { base, siteUrl } from '@/lib/config';
import './globals.css';
const title = 'FormPulse — Catch broken contact forms';
const description = 'Your website is online. Is your contact form working? Explore FormPulse, automated contact form monitoring for agencies and website owners.';
export const metadata: Metadata = {
 metadataBase: new URL(siteUrl + '/'), title, description,
 alternates: { canonical: siteUrl + '/' },
 openGraph: { title, description, siteName:'FormPulse', type:'website', url:siteUrl+'/', images:[{url:siteUrl+'/social.png',width:1200,height:630,alt:'FormPulse: your website is online. Is your contact form working?'}]},
 twitter: { card:'summary_large_image',title,description,images:[siteUrl+'/social.png'] },
 icons: { icon: base+'/logo.svg' },
};
export const viewport: Viewport = { themeColor: '#f7f9fd', width: 'device-width', initialScale: 1 };
export default function Layout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en" className={GeistSans.variable}><body>{children}</body></html>;
}
