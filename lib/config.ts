export const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dimitarbez.github.io/formpulse').replace(/\/$/, '');
export const api = (process.env.NEXT_PUBLIC_FORMPULSE_API_URL || '').trim().replace(/\/$/, '');
export const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL || '';
