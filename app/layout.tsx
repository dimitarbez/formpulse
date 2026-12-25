import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { base, siteUrl } from '@/lib/config';
import './globals.css';
import './field-guide.css';
const title = 'FormLookout — Catch broken contact forms';
const description = 'Don’t let good leads go missing. See how FormLookout will watch contact forms from Send to inbox, and join the early-access list.';
export const metadata: Metadata = {
 metadataBase: new URL(siteUrl + '/'), title, description,
 alternates: { canonical: siteUrl + '/' },
 openGraph: { title, description, siteName:'FormLookout', type:'website', url:siteUrl+'/', images:[{url:siteUrl+'/social.png?v=pip-cut-paper',width:1200,height:630,alt:'FormLookout: contact form monitoring, shown with a simulated failed submission.'}]},
 twitter: { card:'summary_large_image',title,description,images:[siteUrl+'/social.png?v=pip-cut-paper'] },
 icons: { icon: base+'/logo.svg' },
};
export const viewport: Viewport = { themeColor: '#fbf7eb', width: 'device-width', initialScale: 1 };
export default function Layout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en" className={GeistSans.variable}><body>{children}</body></html>;
}
