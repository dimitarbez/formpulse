import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('responsive layout at five viewport widths',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [320,390,768,1024,1440,3840]){
  await page.setViewportSize({width,height:900});await page.goto('.');
  await expect(page.getByRole('heading',{level:1})).toHaveText(/Don’t let good leads go missing/s);
  await expect(page.getByRole('figure',{name:/The dispatch desk/})).toBeVisible();
  await expect(page.getByText('SIMULATED CHECK',{exact:true})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 }
 expect(errors).toEqual([]);
});
test('browser demo, failed check and replay',async({page})=>{
 await page.goto('.');
 await expect(page.getByText('99.8%',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:/legal-group.example/}).click();
 await expect(page.getByRole('heading',{name:'Contact form submission failed'})).toBeVisible();
 await expect(page.getByText('POST /contact · HTTP 500')).toBeVisible();
 await page.getByRole('button',{name:'Close monitor details'}).click();
 await page.getByRole('button',{name:'Activity',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Recent activity'})).toBeVisible();
 await page.getByRole('button',{name:'Run simulated check'}).click();
 await expect(page.getByText('Demo check passed')).toBeVisible();
});
test('ROI defaults, pricing toggle and mobile navigation',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('.');
 await page.getByRole('button',{name:'Open menu'}).click();
 const menu=page.getByRole('navigation',{name:'Mobile navigation'});
 await expect(menu.getByRole('button',{name:'Join early access',exact:true})).toBeVisible();
 await menu.getByRole('link',{name:'Pricing'}).click();
 await expect(page).toHaveURL(/#pricing/);
 await page.getByRole('button',{name:/Annual/}).click();
 await expect(page.getByText('€190 billed annually')).toBeVisible();
 await page.getByRole('button',{name:'Monthly',exact:true}).click();
 await expect(page.getByText('Billed monthly',{exact:true})).toHaveCount(4);
 await expect(page.getByText('€700',{exact:true})).toBeVisible();
 await page.getByLabel('Days form is broken').fill('10');
 await expect(page.getByText('€1,000',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'What happens if my form uses CAPTCHA?'}).press('Enter');
 await expect(page.getByText(/We will not bypass CAPTCHA/)).toBeVisible();
});
test('configured waitlist validates, reports server failure, then success',async({page})=>{
 let count=0;
 await page.route('**/api/**',async route=>{
  const path=new URL(route.request().url()).pathname;
  if(path.endsWith('/api/events')){await route.fulfill({status:200,json:{ok:true}});return;}
  expect(path).toMatch(/\/api\/waitlist$/);
  count++;
  expect(route.request().postDataJSON()).toMatchObject({email:'probe@example.com',website:'https://example.com/',managedWebsites:4,source:'hero'});
  await route.fulfill(count===1?{status:500,json:{ok:false}}:{status:201,json:{ok:true}});
 });
 await page.goto('.');
 const url=page.locator('#site-hero');
 await expect(page.locator('form').filter({has:page.locator('#site-final')}).getByRole('button',{name:'Join early access',exact:true})).toBeVisible();
 await url.fill('not a url');
 await page.locator('form').filter({has:page.locator('#site-hero')}).getByRole('button',{name:'Join early access',exact:true}).click();
 await expect(page.locator('#error-hero')).toContainText(/website URL/);
 await url.fill('example.com');
 await page.locator('form').filter({has:page.locator('#site-hero')}).getByRole('button',{name:'Join early access',exact:true}).click();
 const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();
 await dialog.getByLabel('Email').fill('probe@example.com');await dialog.getByLabel('Managed websites').fill('4');
 const website=dialog.getByLabel('Website URL');
 for (const invalid of ['123','127.0.0.1','192.168.1.1','localhost','host.internal']) {
  await website.fill(invalid);
  await dialog.getByRole('button',{name:'Join early access'}).click();
  await expect(website).toBeFocused();
  await expect(website).toHaveAttribute('aria-invalid','true');
  await expect(dialog.getByRole('alert')).toContainText('public domain');
  expect(count).toBe(0);
 }
 await website.fill('example.com');
 await expect(website).not.toHaveAttribute('aria-invalid','true');
 await dialog.getByRole('button',{name:'Join early access'}).click();
 await expect(dialog.getByRole('alert')).toContainText('couldn’t confirm your signup');
 await dialog.getByRole('button',{name:'Join early access'}).click();
 await expect(dialog.getByRole('heading',{name:"You're on the list."})).toBeVisible();
 await dialog.getByRole('button',{name:'Done'}).click();
 await expect(dialog).not.toBeVisible();
});
test('static routes and WCAG checks',async({page,request})=>{
 for(const path of ['privacy/','terms/','contact/','status/','robots.txt','sitemap.xml','logo.svg','social.png']){
  expect((await request.get(path)).ok(),path).toBeTruthy();
 }
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});await page.goto('.');
  const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(a.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))).toEqual([]);
 }
});

test('signal room compares example delivery outcomes without checking a website',async({page})=>{
 await page.route('**/api/**',r=>r.abort());
 await page.goto('.');
 const watch=page.getByRole('figure',{name:/The dispatch desk/});
 await expect(watch.getByRole('status')).toContainText('The form said');
 await watch.getByRole('button',{name:'Delivered email'}).focus();
 await page.keyboard.press('Enter');
 await expect(watch.getByRole('button',{name:'Delivered email'})).toHaveAttribute('aria-pressed','true');
 await expect(watch.getByRole('status')).toContainText('The message made it.');
 await watch.getByRole('button',{name:'Missing email'}).click();
 await expect(watch.getByRole('status')).toContainText('The test inbox stayed empty');
 await watch.getByRole('button',{name:'Submit error'}).click();
 await expect(watch.getByRole('status')).toContainText('HTTP 500');
});

test('field kit changes the example and can be operated using the keyboard',async({page})=>{
 await page.goto('.');
 await page.getByRole('button',{name:/Delivery receipt/}).focus();
 await page.keyboard.press('Enter');
 await expect(page.getByRole('heading',{name:'Ask the inbox, too.'})).toBeVisible();
 await expect(page.getByText('Delivery deadline')).toBeVisible();
 await page.getByRole('button',{name:/Failure alert/}).click();
 await expect(page.getByRole('heading',{name:'Bring the evidence.'})).toBeVisible();
});
