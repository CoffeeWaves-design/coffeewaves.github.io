const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.on('requestfailed', request => console.log('REQUEST FAILED:', request.url(), request.failure().errorText));

  await page.goto('file:///C:/Users/Abdelrahman%20Walid/.gemini/antigravity/scratch/coffee-waves/dist/index.html', { waitUntil: 'load' });
  
  // check if dom is empty
  const html = await page.content();
  console.log("HTML length:", html.length);
  
  await browser.close();
})();
