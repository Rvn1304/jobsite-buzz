const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.on('requestfailed', request =>
    console.log('REQUEST FAILED:', request.url(), request.failure().errorText)
  );

  console.log('Navigating to http://localhost:4175...');
  await page.goto('http://localhost:4175', { waitUntil: 'networkidle2' });
  
  const rootHtml = await page.$eval('#root', el => el.innerHTML);
  console.log('Root HTML:', rootHtml);

  await browser.close();
})();
