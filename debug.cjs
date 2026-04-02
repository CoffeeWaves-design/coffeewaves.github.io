const fs = require('fs');
const puppeteer = require('puppeteer');

// Fix html
let html = fs.readFileSync('dist/index.html', 'utf8');
html = html.replace(/<script type="module" crossorigin>/g, '<script defer>');
fs.writeFileSync('dist/index.html', html);

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.on('requestfailed', request => console.log('REQUEST FAILED:', request.url(), request.failure().errorText));

  await page.goto('file:///C:/Users/Abdelrahman%20Walid/.gemini/antigravity/scratch/coffee-waves/dist/index.html', { waitUntil: 'load' });
  
  await browser.close();
})();
