const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const htmlPath = path.resolve(__dirname, 'job_offer.html');
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });

  // Wait a moment for any web fonts to load
  await page.waitForTimeout(2000);

  await page.pdf({
    path: path.resolve(__dirname, 'job_offer.pdf'),
    format: 'A4',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  });

  await browser.close();
  console.log('PDF generated: job_offer.pdf');
})();
