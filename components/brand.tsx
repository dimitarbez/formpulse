import { base } from '@/lib/config';
export function Brand({href = '#top'}:{href?:string}) {
 return <a className="brand" href={href}><img src={base+'/logo.svg'} width={34} height={34} alt=""/><span>FormLookout</span></a>;
}
