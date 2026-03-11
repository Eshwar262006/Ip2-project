const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
    
    await page.goto('http://localhost:3008');
    
    // Login as staff
    await page.type('#username', 'testuser123'); // assuming testuser123 is staff as subagent created it
    await page.type('#password', 'testuser123');
    await page.click('#auth-btn');
    
    await page.waitForTimeout(2000);
    
    // Attempt to click overview tab
    console.log('Clicking overview tab...');
    await page.click('#tab-overview');
    
    await page.waitForTimeout(1000);
    
    await browser.close();
})();
