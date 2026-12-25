export const plans = [
 {id:'free',name:'Free',price:0,sub:'For one essential form.',items:['1 monitored form','Weekly testing','Email alerts','7-day history']},
 {id:'starter',name:'Starter',price:9,sub:'For independent makers.',items:['3 monitored forms','Daily testing','Email alerts','Screenshot diagnostics','30-day history']},
 {id:'professional',name:'Professional',price:19,sub:'For growing sites and teams.',items:['10 monitored forms','Daily testing','Email verification','Slack notifications','90-day history']},
 {id:'agency',name:'Agency',price:49,sub:'For your client portfolio.',items:['40 monitored forms','Daily testing','Client reports','Webhooks','Team access','180-day history']},
 {id:'agency-plus',name:'Agency Plus',price:99,sub:'For high-volume agencies.',items:['100 monitored forms','All Agency features','Priority support','Extended history']}
] as const;
export const faqs = [
 ['How does FormLookout test my contact forms?', 'The planned service opens your page in a real browser, follows a configured test path, submits a labeled test entry and checks the outcome. The preview on this page is simulated and does not visit your site.'],
 ['Will I receive fake inquiries?', 'A real monitoring check will intentionally send a clearly labeled test submission after you authorize it. Route or filter those tests separately so your team can recognize them. The demo sends nothing.'],
 ['Does FormLookout work with WordPress?', 'WordPress is a target, including popular form plugins. Compatibility depends on each form’s configuration, and we are not claiming any verified integrations during validation.'],
 ['What happens if my form uses CAPTCHA?', 'We will not bypass CAPTCHA. A protected form may need an owner-approved test configuration, supported test keys in staging, or a safe alternative test path. If none is available, we cannot verify submission.'],
 ['How does email verification work?', 'The planned check looks for a uniquely tagged test message at a destination you configure. A successful browser response and verified email delivery are reported separately.'],
 ['Do I need to install a plugin?', 'The intended workflow runs from a browser and does not require a FormLookout plugin. You may need an ownership verification step or a form-specific configuration.'],
 ['Can I monitor multiple client websites?', 'Yes, that is a planned use case for agencies. Each site must be verified and authorized before checks can run. Plan limits shown here are proposed.'],
 ['How quickly will I be notified?', 'The goal is to notify you once a scheduled check detects a failure. Time to detection depends on the check interval; an outage between checks may not be detected. No notification SLA is advertised.'],
 ['Can I cancel anytime?', 'No payments or subscriptions are taken on this site. Subscription and cancellation terms will be published before billing is available.'],
 ['How is my data protected?', 'The waitlist only requests your email, website URL and an optional website count. Do not enter credentials or customer information. Test submission handling and retention will be documented before monitoring launches.']
] as const;
