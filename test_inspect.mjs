import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const url = 'http://localhost:5174';

  console.log('\n========================================');
  console.log('DETAILED INSPECTION TEST');
  console.log('========================================\n');

  try {
    await page.goto(url);
    await page.waitForLoadState('networkidle');

    // Inspect first company row HTML
    console.log('FIRST COMPANY ROW STRUCTURE:');
    const firstRowHTML = await page.locator('button:has(h3)').first().evaluate(el => el.outerHTML);
    console.log(firstRowHTML.substring(0, 500));
    
    // Check for images
    console.log('\n\nIMAGE ELEMENTS IN PAGE:');
    const imageCount = await page.locator('img').count();
    console.log(`Total img tags: ${imageCount}`);
    
    if (imageCount > 0) {
      const firstImg = await page.locator('img').first();
      const src = await firstImg.getAttribute('src');
      const alt = await firstImg.getAttribute('alt');
      const cssClass = await firstImg.getAttribute('class');
      console.log(`First img src: ${src}`);
      console.log(`First img alt: ${alt}`);
      console.log(`First img class: ${cssClass}`);
    }

    // Check for divs with border
    console.log('\n\nBADGES WITH BORDER:');
    const borderDivs = await page.locator('div[class*="border"][class*="border-[--color-carbon-ink]"]').count();
    console.log(`Divs with carbon-ink border: ${borderDivs}`);
    
    // Look for any element with initials
    console.log('\n\nELEMENTS WITH INITIALS:');
    const allDivs = await page.$$('div');
    let foundInitials = false;
    for (let i = 0; i < Math.min(50, allDivs.length); i++) {
      const text = await allDivs[i].textContent();
      const trimmed = text.trim();
      if (trimmed.match(/^[A-Z]{1,2}$/) && trimmed.length <= 2) {
        console.log(`  Found initials: "${trimmed}" in div`);
        foundInitials = true;
      }
    }
    if (!foundInitials) {
      console.log(`  No initials found in first 50 divs`);
    }

    // Check page title and structure
    console.log('\n\nPAGE STRUCTURE:');
    const h1 = await page.$('h1');
    const h1Text = await h1.textContent();
    console.log(`H1: "${h1Text}"`);
    
    const searchInput = await page.$('input[placeholder="Search companies..."]');
    console.log(`Search input present: ${!!searchInput}`);
    
    const categorySection = await page.$$('button[class*="text-[--text-caption]"][class*="font-normal"]');
    console.log(`Category buttons: ${categorySection.length}`);
    
    const form = await page.$('form');
    console.log(`Suggest form present: ${!!form}`);
    
    const footer = await page.$('footer');
    console.log(`Footer present: ${!!footer}`);

    // Check one company expanded view
    console.log('\n\nEXPANDED COMPANY VIEW:');
    const firstCompany = await page.locator('button:has(h3)').first();
    await firstCompany.click();
    await page.waitForTimeout(300);
    
    const expandedDiv = await page.$('div[class*="bg-[#fffaf8]"]');
    console.log(`Expanded view div present: ${!!expandedDiv}`);
    
    const steps = await page.$$('ol li');
    console.log(`Step items: ${steps.length}`);
    
    const phone = await page.$('a[href^="tel:"]');
    console.log(`Phone link present: ${!!phone}`);
    
    const notes = await page.$('h4:has-text("Notes")');
    console.log(`Notes section visible: ${!!notes}`);

    console.log('\n========================================\n');

  } catch (error) {
    console.error('ERROR:', error.message);
  } finally {
    await browser.close();
  }
})();
