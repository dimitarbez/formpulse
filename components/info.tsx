import { Brand } from './brand';
import { base } from '@/lib/config';
export function Info({title,children}:{title:string,children:React.ReactNode}){
 return <><header className="site-nav"><div className="navbar container"><Brand href={base+'/'}/></div></header><main className="info container"><a href={base+'/'}>Back to FormLookout</a><h1>{title}</h1>{children}</main></>;
}
