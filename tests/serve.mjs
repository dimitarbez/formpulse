import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const dir=resolve('out');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain','.woff2':'font/woff2'};
createServer(async(req,res)=>{
 try{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/formpulse(?=\/|$)/,'');
 let f=resolve(dir,'.'+path);
 if(!f.startsWith(dir+sep)&&f!==dir)throw Error();
 if((await stat(f)).isDirectory()) f=resolve(f,'index.html');
 res.setHeader('Content-Type',mime[extname(f)]||'application/octet-stream');res.end(await readFile(f));
 }catch{res.statusCode=404;res.end('Not found');}
}).listen(4173,'127.0.0.1');
