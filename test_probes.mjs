import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const url = 'http://localhost:5174';

  console.log('\n========================================');
  console.log('SKIP THE BOT - EDGE CASE & PROBE TESTS');
  console.log('========================================\n');

  try {
    await page.goto(url);
    await page.waitForLoadState('networkidle');

    // Probe 1: Logo badges - inspect actual state
    console.log('PROBE 1: Logo Badge Investigation');
    const images = await page.$$('img[alt]');
    console.log(`   Images found: ${images.length}`);
    
    const badges = await page.$$('div.flex.flex-shrink-0');
    console.log(`   Badge containers: ${badges.length}`);
    
    for (let i = 0; i < Math.min(2, badges.length); i++) {
      const imgInBadge = await badges[i].$('img');
      const textInBadge = await badges[i].textContent();
      console.log(`   Badge ${i + 1}: has img: ${!!imgInBadge}, text: "${textInBadge.trim()}"`);
    }

    // Probe 2: Empty form submission
    console.log('\nPROBE 2: Empty Form Submission');
    const companyInput = await page.$('input[placeholder*="e.g., Comcast"]');
    const submitBtn = await page.$('button[type="submit"]');
    
    await submitBtn.click();
    await page.waitForTimeout(500);
    
    const thanksMsg = await page.locator('div:has-text("Thanks")').count();
    console.log(`   Empty form shows "Thanks" message: ${thanksMsg > 0}`);
    
    // Wait for clear
    await page.waitForTimeout(3500);

    // Probe 3: Rapid category clicks
    console.log('\nPROBE 3: Rapid Category Click Stress Test');
    const categoryBtns = await page.$$('div.flex.flex-wrap > button');
    if (categoryBtns.length > 0) {
      const firstBtn = categoryBtns[0];
      for (let i = 0; i < 5; i++) {
        await firstBtn.click();
        await page.waitForTimeout(50);
      }
      await page.waitForTimeout(300);
      const companiesAfterRapid = await page.$$('button:has(h3)');
      console.log(`   After 5 rapid clicks: ${companiesAfterRapid.length} companies shown`);
    }

    // Probe 4: Very long search (many characters)
    console.log('\nPROBE 4: Very Long Search String');
    const searchInput = await page.$('input[placeholder="Search companies..."]');
    const longSearch = 'a'.repeat(100);
    await searchInput.fill(longSearch);
    await page.waitForTimeout(300);
    const longSearchResult = await page.$$('button:has(h3)');
    console.log(`   Search with 100 'a' chars: ${longSearchResult.length} companies (no crash)`);
    await searchInput.fill('');
    await page.waitForTimeout(300);

    // Probe 5: Search + Category combination
    console.log('\nPROBE 5: Search + Category Filter Combo');
    await searchInput.fill('Press');
    await page.waitForTimeout(300);
    const searchOnlyCount = await page.$$('button:has(h3)');
    console.log(`   "Press" search alone: ${searchOnlyCount.length} results`);
    
    const categoryBtns2 = await page.$$('div.flex.flex-wrap > button');
    const telecomBtn = categoryBtns2.find(async (btn) => {
      const text = await btn.textContent();
      return text.includes('Telecom');
    });
    await telecomBtn.click();
    await page.waitForTimeout(300);
    const combinedCount = await page.$$('button:has(h3)');
    console.log(`   "Press" + "Telecom" filter: ${combinedCount.length} results`);
    await searchInput.fill('');
    await telecomBtn.click();

    // Probe 6: Viewport size check (responsive)
    console.log('\nPROBE 6: Responsive Viewport Test');
    await page.setViewportSize({ width: 480, height: 800 });
    await page.waitForTimeout(300);
    const mobileCompanies = await page.$$('button:has(h3)');
    console.log(`   Mobile (480x800): ${mobileCompanies.length} companies still visible`);
    
    // Verify layout didn't break
    const header = await page.$('h1');
    const headerVisible = await header.isVisible();
    console.log(`   Header visible on mobile: ${headerVisible}`);
    
    const searchBarMobile = await page.$('input[placeholder="Search companies..."]');
    const searchVisible = await searchBarMobile.isVisible();
    console.log(`   Search bar visible on mobile: ${searchVisible}`);
    
    // Reset to desktop
    await page.setViewportSize({ width: 1280, height: 720 });

    // Probe 7: Company with all fields (FedEx has all fields)
    console.log('\nPROBE 7: Company With All Optional Fields');
    const allCompanies = await page.$$('button:has(h3)');
    let fedexBtn = null;
    for (const btn of allCompanies) {
      const text = await btn.textContent();
      if (text.includes('FedEx')) {
        fedexBtn = btn;
        break;
      }
    }
    
    if (fedexBtn) {
      await fedexBtn.click();
      await page.waitForTimeout(300);
      const notes = await page.locator('h4:has-text("Notes")').count();
      const holdTime = await page.locator('p:has-text("Avg hold time")').count();
      const steps = await page.$$('ol li');
      console.log(`   FedEx expanded - Notes: ${notes > 0}, Hold time: ${holdTime > 0}, Steps: ${steps.length}`);
      await fedexBtn.click();
    }

    // Probe 8: Phone number format
    console.log('\nPROBE 8: Phone Number Link Verification');
    const firstCompany = (await page.$$('button:has(h3)'))[0];
    await firstCompany.click();
    await page.waitForTimeout(300);
    
    const phoneLink = await page.$('a[href^="tel:"]');
    if (phoneLink) {
      const href = await phoneLink.getAttribute('href');
      const linkText = await phoneLink.textContent();
      console.log(`   Phone href: ${href}`);
      console.log(`   Phone text: ${linkText}`);
      console.log(`   Format valid: ${href.startsWith('tel:') && linkText.match(/[\d\-]/)} `);
    }
    await firstCompany.click();

    // Probe 9: Placeholder text visibility
    console.log('\nPROBE 9: Form Placeholder Visibility');
    const companyPlaceholder = await page.$('input[placeholder*="e.g., Comcast"]');
    const companyAttr = await companyPlaceholder.getAttribute('placeholder');
    const trickTextarea = await page.$('textarea[placeholder*="Describe the trick"]');
    const trickAttr = await trickTextarea.getAttribute('placeholder');
    
    console.log(`   Company placeholder: "${companyAttr}"`);
    console.log(`   Trick placeholder: "${trickAttr}"`);

    // Probe 10: Form submit with only company name
    console.log('\nPROBE 10: Partial Form Submission (Company Only)');
    await companyInput.fill('TestComp');
    const submitBtn2 = await page.$('button[type="submit"]');
    await submitBtn2.click();
    await page.waitForTimeout(500);
    
    const thanksMsgPartial = await page.locator('div:has-text("Thanks")').count();
    console.log(`   Partial submission shows "Thanks": ${thanksMsgPartial > 0} (form allows incomplete)`);
    
    await page.waitForTimeout(3500);

    // Take a screenshot
    console.log('\nCAPTURING SCREENSHOT');
    await page.screenshot({ path: '/Users/geetu/Claude 6/test_screenshot.png' });
    console.log('   ✅ Screenshot saved to test_screenshot.png');

    console.log('\n========================================');
    console.log('PROBES COMPLETED');
    console.log('========================================\n');

  } catch (error) {
    console.error('❌ PROBE FAILED:', error.message);
  } finally {
    await browser.close();
  }
})();
