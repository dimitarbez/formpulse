import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
const server=spawn(process.execPath,['tests/serve.mjs'],{stdio:'inherit'});
const url='http://127.0.0.1:4173/formpulse/';
let browser;
try{
 for(let i=0;i<40;i++){try{if((await fetch(url)).ok)break;}catch{}await new Promise(r=>setTimeout(r,200));}
 await mkdir('review',{recursive:true}); browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
 for(const [width,height] of [[1440,960],[1024,900],[768,980],[390,844],[320,740]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 await page.route('**/api/**',r=>r.abort());
 await page.goto(url);await page.evaluate(()=>document.fonts.ready);
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 if(overflow)throw Error('Overflow at '+width+': '+overflow);
 if(width!==320){await page.screenshot({path:'review/formlookout-'+width+'.png',fullPage:true});await page.screenshot({path:'review/hero-'+width+'.png'});}
 if(width===1440||width===390){
  const desk=page.locator('.dispatch');
  await desk.screenshot({path:'review/dispatch-'+width+'-watch.png'});
  for(const [btn,pose] of [['Submit error','signal'],['Delivered email','deliver']]){
   await desk.getByRole('button',{name:btn}).click();
   await desk.locator('[data-pose='+pose+']').waitFor({state:'visible'});
   await desk.screenshot({path:'review/dispatch-'+width+'-'+pose+'.png'});
  }
 }
 await page.close();}
}finally{await browser?.close();server.kill();}

