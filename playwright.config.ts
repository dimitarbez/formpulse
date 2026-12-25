import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./tests',workers:2,timeout:24000,
 use:{baseURL:'http://127.0.0.1:4173/formpulse/',reducedMotion:'reduce',launchOptions:{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}},
 webServer:{command:'node tests/serve.mjs',url:'http://127.0.0.1:4173/formpulse/',reuseExistingServer:!process.env.CI}
});
