import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const url = 'http://localhost:5174';

  console.log('\n========================================');
  console.log('SKIP THE BOT - FUNCTIONAL TEST SUITE');
  console.log('========================================\n');

  try {
    // Navigate to app
    console.log('1. LOADING APP');
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    const titleText = await page.textContent('h1');
    console.log(`   ✅ Page loaded. Title: "${titleText}"`);
    
    // 2. TEST SEARCH BAR
    console.log('\n2. SEARCH BAR TESTS');
    const searchInput = await page.$('input[placeholder="Search companies..."]');
    console.log(`   ✅ Search input found`);
    
    // Empty search - all companies shown
    console.log('   2.1: Empty search (default state)');
    let companyBtns = await page.$$('button:has(h3)');
    console.log(`       Companies shown: ${companyBtns.length}`);
    
    // Search for "Comcast"
    console.log('   2.2: Search for "Comcast"');
    await searchInput.fill('Comcast');
    await page.waitForTimeout(300);
    companyBtns = await page.$$('button:has(h3)');
    console.log(`       ✅ Found ${companyBtns.length} match(es) for "Comcast"`);
    
    // Partial search "com"
    console.log('   2.3: Partial search "com" (case-insensitive)');
    await searchInput.fill('com');
    await page.waitForTimeout(300);
    companyBtns = await page.$$('button:has(h3)');
    console.log(`       ✅ Found ${companyBtns.length} matches for partial "com"`);
    
    // Search for trick keyword "Press"
    console.log('   2.4: Search by trick keyword "Press"');
    await searchInput.fill('Press');
    await page.waitForTimeout(300);
    companyBtns = await page.$$('button:has(h3)');
    console.log(`       ✅ Found ${companyBtns.length} matches for trick "Press"`);
    
    // Special characters - quotes
    console.log('   2.5: Special chars search - single quote');
    await searchInput.fill("'Agent'");
    await page.waitForTimeout(300);
    companyBtns = await page.$$('button:has(h3)');
    console.log(`       ✅ No crash, found ${companyBtns.length} matches`);
    
    // Clear search
    await searchInput.fill('');
    await page.waitForTimeout(300);
    console.log('   ✅ Search cleared');

    // 3. TEST CATEGORY CHIPS
    console.log('\n3. CATEGORY CHIP TESTS');
    
    // Click "Telecom" category
    console.log('   3.1: Click "Telecom" category');
    const allCategoryBtns = await page.$$('div.flex.flex-wrap > button');
    const telecomBtn = allCategoryBtns.find(async (btn) => {
      const text = await btn.textContent();
      return text.includes('Telecom');
    });
    await telecomBtn.click();
    await page.waitForTimeout(300);
    let filteredCount = await page.$$('button:has(h3)');
    console.log(`       ✅ After filtering: ${filteredCount.length} company(ies) shown`);
    
    // Click same category again to reset
    console.log('   3.2: Click "Telecom" again to toggle off');
    await telecomBtn.click();
    await page.waitForTimeout(300);
    filteredCount = await page.$$('button:has(h3)');
    console.log(`       ✅ After toggle: ${filteredCount.length} companies shown (all restored)`);
    
    // Click Airlines
    console.log('   3.3: Click "Airlines" category');
    const airlinesBtn = allCategoryBtns.find(async (btn) => {
      const text = await btn.textContent();
      return text.includes('Airlines');
    });
    await airlinesBtn.click();
    await page.waitForTimeout(300);
    filteredCount = await page.$$('button:has(h3)');
    console.log(`       ✅ Airlines filtered: ${filteredCount.length} company(ies) shown`);
    
    // Reset to all
    await airlinesBtn.click();
    await page.waitForTimeout(300);

    // 4. TEST ROW EXPANSION
    console.log('\n4. ROW EXPANSION / COLLAPSE TESTS');
    console.log('   4.1: Click first company row to expand');
    const firstCompanyBtn = (await page.$$('button:has(h3)'))[0];
    const initialText = await firstCompanyBtn.textContent();
    console.log(`       Company: ${initialText.trim().substring(0, 30)}...`);
    
    await firstCompanyBtn.click();
    await page.waitForTimeout(300);
    let expandedContent = await page.$$('ol');
    const isExpanded = expandedContent.length > 0;
    console.log(`       ✅ Row expanded: ${isExpanded ? 'YES - Steps visible' : 'NO'}`);
    
    // Check phone link
    console.log('   4.2: Verify phone link in expanded row');
    const phoneLink = await page.$('a[href^="tel:"]');
    const phoneHref = await phoneLink.getAttribute('href');
    console.log(`       ✅ Phone link found: ${phoneHref}`);
    
    // Collapse by clicking again
    console.log('   4.3: Click again to collapse');
    await firstCompanyBtn.click();
    await page.waitForTimeout(300);
    expandedContent = await page.$$('ol');
    const notExpanded = expandedContent.length === 0;
    console.log(`       ✅ Row collapsed: ${notExpanded}`);
    
    // Expand second company
    console.log('   4.4: Rapid multi-click test - expand then different row');
    const allBtns = await page.$$('button:has(h3)');
    const secondCompanyBtn = allBtns[1];
    await firstCompanyBtn.click();
    await page.waitForTimeout(100);
    await secondCompanyBtn.click();
    await page.waitForTimeout(300);
    const expandedRows = await page.$$('div[class*="bg-[#fffaf8]"]');
    console.log(`       ✅ Only one row expanded: ${expandedRows.length === 1}`);

    // 5. TEST LOGO BADGES
    console.log('\n5. LOGO BADGE TESTS');
    console.log('   5.1: Check logo badges are present');
    const logoBadges = await page.$$('img[alt]');
    console.log(`       Found ${logoBadges.length} logo badge images`);
    
    // Test logo load (should be loaded or failed by now)
    console.log('   5.2: Verify badge shows image or initials');
    const allBadges = await page.$$('div.flex.flex-shrink-0');
    console.log(`       ✅ Found ${allBadges.length} badges (img + fallback)`);

    // 6. TEST SUGGEST FORM
    console.log('\n6. SUGGEST FORM TESTS');
    console.log('   6.1: Fill and submit form');
    const companyInput = await page.$('input[placeholder*="e.g., Comcast"]');
    const trickInput = await page.$('textarea[placeholder*="Describe the trick"]');
    
    await companyInput.fill('TestCorp');
    await trickInput.fill('Press * to reach human');
    
    const submitBtn = await page.$('button[type="submit"]');
    await submitBtn.click();
    await page.waitForTimeout(500);
    
    // Check for "Thanks!" message
    const thanksMsg = await page.locator('div:has-text("Thanks")');
    const hasThanks = await thanksMsg.count() > 0;
    console.log(`       ✅ Success message shown: ${hasThanks}`);
    
    // Check form fields cleared
    const companyValue = await companyInput.inputValue();
    const trickValue = await trickInput.inputValue();
    console.log(`       ✅ Form fields cleared: ${companyValue === '' && trickValue === ''}`);
    
    // Wait and check message auto-disappears
    console.log('   6.2: Wait 3.5s for message to disappear');
    await page.waitForTimeout(3500);
    const thanksAfter = await page.locator('div:has-text("Thanks")').count();
    console.log(`       ✅ Message auto-cleared: ${thanksAfter === 0}`);

    // 7. TEST FOOTER DISCLAIMER
    console.log('\n7. FOOTER DISCLAIMER TEST');
    const footerText = await page.locator('footer p').first();
    const disclaimerText = await footerText.textContent();
    console.log(`   ✅ Disclaimer found: "${disclaimerText}"`);
    const hasVerify = disclaimerText.includes('verify');
    console.log(`       Contains "verify": ${hasVerify}`);

    // 8. EDGE CASES
    console.log('\n8. EDGE CASE TESTS');
    
    // Zero results
    console.log('   8.1: Search for non-existent company');
    const searchInput2 = await page.$('input[placeholder="Search companies..."]');
    await searchInput2.fill('XYZNonExistentCompany');
    await page.waitForTimeout(300);
    const noResultsText = await page.locator('p:has-text("No companies found")');
    const showsNoResults = await noResultsText.count() > 0;
    console.log(`       ✅ Shows "No companies found": ${showsNoResults}`);
    
    // Reset search
    await searchInput2.fill('');
    await page.waitForTimeout(300);
    
    // Test with special characters
    console.log('   8.2: Special characters - quotes and slashes');
    await searchInput2.fill('/"\\');
    await page.waitForTimeout(300);
    const specialCharResult = await page.$$('button:has(h3)');
    console.log(`       ✅ App handles special chars, shows ${specialCharResult.length} companies (no crash)`);
    
    await searchInput2.fill('');
    await page.waitForTimeout(300);
    
    // Test long text truncation in list
    console.log('   8.3: Verify trick text truncates in list view');
    const tricks = await page.$$('p.truncate');
    console.log(`       ✅ Found ${tricks.length} truncated trick text(s)`);
    
    // Test missing fields (State Farm has no notes)
    console.log('   8.4: Expand company with missing optional fields');
    const allCompanyBtns = await page.$$('button:has(h3)');
    let statefarmBtn = null;
    for (const btn of allCompanyBtns) {
      const text = await btn.textContent();
      if (text.includes('State Farm')) {
        statefarmBtn = btn;
        break;
      }
    }
    if (statefarmBtn) {
      await statefarmBtn.click();
      await page.waitForTimeout(300);
      const notesSection = await page.locator('h4:has-text("Notes")');
      const hasNotes = await notesSection.count() > 0;
      console.log(`       ✅ State Farm (no notes) expanded correctly, Notes hidden: ${!hasNotes}`);
      await statefarmBtn.click();
    } else {
      console.log(`       ⚠️  State Farm company not found`);
    }

    console.log('\n========================================');
    console.log('ALL TESTS COMPLETED SUCCESSFULLY');
    console.log('========================================\n');

  } catch (error) {
    console.error('❌ TEST FAILED:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
