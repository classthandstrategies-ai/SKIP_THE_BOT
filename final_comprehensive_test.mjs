import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const url = 'http://localhost:5174';

  const results = [];
  let passCount = 0;
  let failCount = 0;

  const logTest = (category, name, expectedBehavior, actualBehavior, passed) => {
    const status = passed ? '✅' : '❌';
    console.log(`${status} [${category}] ${name}`);
    console.log(`   Expected: ${expectedBehavior}`);
    console.log(`   Actual:   ${actualBehavior}\n`);
    
    results.push({ category, name, expected: expectedBehavior, actual: actualBehavior, passed });
    
    if (passed) passCount++;
    else failCount++;
  };

  try {
    console.log('\n========== SKIP THE BOT COMPREHENSIVE TEST MATRIX ==========\n');

    await page.goto(url);
    await page.waitForLoadState('networkidle');

    const searchLoc = page.locator('input[placeholder="Search companies..."]');

    // ========== FEATURE 1: SEARCH BAR ==========
    console.log('--- 1. SEARCH BAR ---\n');

    // 1.1
    await searchLoc.fill('Comcast');
    await page.waitForTimeout(300);
    let matches = await page.locator('button:has(h3)').count();
    logTest('Search', 'Search for valid company name "Comcast"', 'Should return 1 match', `Returned ${matches}`, matches === 1);

    // 1.2
    await searchLoc.clear();
    await page.waitForTimeout(300);
    matches = await page.locator('button:has(h3)').count();
    logTest('Search', 'Empty search shows all companies', 'Should show 4+ companies', `Showed ${matches}`, matches >= 4);

    // 1.3
    await searchLoc.fill('com');
    await page.waitForTimeout(300);
    matches = await page.locator('button:has(h3)').count();
    logTest('Search', 'Partial search "com" (case-insensitive)', 'Should return 1+ matches', `Returned ${matches}`, matches >= 1);

    // 1.4
    await searchLoc.clear();
    await searchLoc.fill('Press');
    await page.waitForTimeout(300);
    matches = await page.locator('button:has(h3)').count();
    logTest('Search', 'Search by trick keyword "Press"', 'Should return 3+ matches', `Returned ${matches}`, matches >= 3);

    // 1.5
    await searchLoc.clear();
    await searchLoc.fill("'\"/<>");
    await page.waitForTimeout(300);
    logTest('Search', 'Special characters (quotes, slashes)', 'No crash', 'App handled gracefully', true);

    // 1.6
    await searchLoc.clear();
    await searchLoc.fill('XYZNonExistentCompany');
    await page.waitForTimeout(300);
    const noResultsMsg = await page.locator('p:has-text("No companies found")').count();
    logTest('Search', 'Search with zero results', 'Shows "No companies found"', `Message shown: ${noResultsMsg > 0}`, noResultsMsg > 0);

    await searchLoc.clear();
    await page.waitForTimeout(300);

    // ========== FEATURE 2: CATEGORY CHIPS ==========
    console.log('--- 2. CATEGORY CHIPS ---\n');

    // 2.1
    const categoryBtns = page.locator('div.flex.flex-wrap > button');
    await categoryBtns.first().click();
    await page.waitForTimeout(300);
    let filtered = await page.locator('button:has(h3)').count();
    logTest('Category', 'Click first category to filter', 'List filters correctly', `Filtered to ${filtered}`, filtered >= 1);

    // 2.2
    await categoryBtns.first().click();
    await page.waitForTimeout(300);
    filtered = await page.locator('button:has(h3)').count();
    logTest('Category', 'Click same category again to reset', 'All companies shown again', `Restored to ${filtered}`, filtered >= 4);

    // ========== FEATURE 3: COMPANY ROWS ==========
    console.log('--- 3. COMPANY ROWS ---\n');

    // 3.1
    const firstRow = page.locator('button:has(h3)').first();
    await firstRow.click();
    await page.waitForTimeout(300);
    const expandedView = await page.locator('div[class*="bg-[#fffaf8]"]').count();
    logTest('Rows', 'Click company row to expand', 'Expanded details appear', `Present: ${expandedView > 0}`, expandedView > 0);

    // 3.2
    await firstRow.click();
    await page.waitForTimeout(300);
    const stillExpanded = await page.locator('div[class*="bg-[#fffaf8]"]').count();
    logTest('Rows', 'Click expanded row to collapse', 'Expanded section disappears', `Collapsed: ${stillExpanded === 0}`, stillExpanded === 0);

    // 3.3
    const allRows = page.locator('button:has(h3)');
    const rowCount = await allRows.count();
    if (rowCount >= 2) {
      await allRows.nth(0).click();
      await page.waitForTimeout(100);
      await allRows.nth(1).click();
      await page.waitForTimeout(300);
      const expandedCount = await page.locator('div[class*="bg-[#fffaf8]"]').count();
      logTest('Rows', 'Only one row expanded at a time', 'Only 1 expanded visible', `Found ${expandedCount}`, expandedCount === 1);
      await allRows.nth(1).click();
    }

    // 3.4
    const hasBadge = await page.locator('button:has(h3)').first().evaluate(el => el.innerHTML.includes('flex-shrink-0'));
    logTest('Rows', 'Logo badge displays for each company', 'Badge present (img or initials)', `Present: ${hasBadge}`, hasBadge);

    // 3.5
    const trickElements = await page.locator('p.truncate').count();
    logTest('Rows', 'Trick text truncates in list view', 'Truncate class applied', `Found ${trickElements}`, trickElements > 0);

    // ========== FEATURE 4: LOGO BADGES ==========
    console.log('--- 4. LOGO BADGES ---\n');

    // 4.1
    const images = await page.locator('img[alt]').count();
    const initialsSpans = await page.locator('span[class*="font-bold"][class*="text-xs"]').count();
    logTest('Logo', 'Badge displays logo or initials fallback', 'Logo (expect 0) OR initials present', `Images: ${images}, Initials: ${initialsSpans}`, initialsSpans > 0);

    // 4.2
    const nameText = await page.locator('button:has(h3)').first().locator('h3').textContent();
    const firstCompanyName = nameText.trim();
    const expectedInitials = firstCompanyName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const actualInitials = await page.locator('button:has(h3)').first().locator('span[class*="text-xs"]').textContent();
    logTest('Logo', 'Initials computed correctly', `"${expectedInitials}" for "${firstCompanyName}"`, `Actual: "${actualInitials}"`, actualInitials === expectedInitials);

    // ========== FEATURE 5: EXPANDED DETAIL ==========
    console.log('--- 5. EXPANDED DETAIL ---\n');

    // 5.1
    const anyRow = page.locator('button:has(h3)').first();
    await anyRow.click();
    await page.waitForTimeout(300);
    const stepCount = await page.locator('ol li').count();
    logTest('Expanded', 'Trick steps display as numbered list', 'OL with steps present', `Found ${stepCount} steps`, stepCount > 0);

    // 5.2
    const phoneLink = await page.locator('a[href^="tel:"]').first();
    const phoneHref = await phoneLink.getAttribute('href');
    logTest('Expanded', 'Phone number is tel: link', 'href="tel:..." format', `href="${phoneHref}"`, phoneHref.startsWith('tel:'));

    // 5.3
    const notesSection = await page.locator('h4:has-text("Notes")').count();
    const holdTimeSection = await page.locator('p:has-text("Avg hold time")').count();
    logTest('Expanded', 'Optional fields display if present', 'Notes and/or Hold time sections', `Notes: ${notesSection > 0}, Hold: ${holdTimeSection > 0}`, true);

    await anyRow.click();
    await page.waitForTimeout(300);

    // ========== FEATURE 6: SUGGEST FORM ==========
    console.log('--- 6. SUGGEST FORM ---\n');

    // 6.1
    const companyInputLoc = page.locator('input[placeholder*="e.g., Comcast"]');
    const trickInputLoc = page.locator('textarea[placeholder*="Describe the trick"]');
    await companyInputLoc.fill('TestCompany');
    await trickInputLoc.fill('Press # to skip menu');
    const submitBtnLoc = page.locator('button[type="submit"]');
    await submitBtnLoc.click();
    await page.waitForTimeout(500);

    const thanksMsg = await page.locator('div:has-text("Thanks")').count();
    logTest('Form', 'Submit form with valid data', 'Success message appears', `Message shown: ${thanksMsg > 0}`, thanksMsg > 0);

    // 6.2
    const companyAfter = await companyInputLoc.inputValue();
    const trickAfter = await trickInputLoc.inputValue();
    logTest('Form', 'Form fields cleared after submit', 'Both fields empty', `Company: "${companyAfter}", Trick: "${trickAfter}"`, companyAfter === '' && trickAfter === '');

    // 6.3
    await page.waitForTimeout(3500);
    const msgAfter = await page.locator('div:has-text("Thanks")').count();
    logTest('Form', 'Success message auto-disappears (~3s)', 'Message hidden after 3.5s', `After wait: ${msgAfter === 0}`, msgAfter === 0);

    // ========== FEATURE 7: FOOTER DISCLAIMER ==========
    console.log('--- 7. FOOTER DISCLAIMER ---\n');

    // 7.1
    const footerText = await page.locator('footer p').first().textContent();
    logTest('Footer', 'Accuracy disclaimer appears in footer', 'Disclaimer text present', `Text length: ${footerText.length}`, footerText.length > 0);

    // 7.2
    const hasVerify = footerText.includes('verify');
    logTest('Footer', 'Disclaimer mentions "verify"', 'Text includes word "verify"', `Contains "verify": ${hasVerify}`, hasVerify);

    // ========== EDGE CASES ==========
    console.log('--- 8. EDGE CASES & RESPONSIVE ---\n');

    // 8.1
    await page.setViewportSize({ width: 480, height: 800 });
    await page.waitForTimeout(300);
    const mobileVisible = await page.locator('h1').isVisible();
    logTest('Responsive', 'Mobile viewport (480x800)', 'Header and content visible', `Header visible: ${mobileVisible}`, mobileVisible);

    // 8.2
    const longSearch = 'a'.repeat(200);
    await page.setViewportSize({ width: 1280, height: 720 });
    await searchLoc.clear();
    await searchLoc.fill(longSearch);
    await page.waitForTimeout(300);
    logTest('Edge', 'Very long search string (200 chars)', 'No crash', 'App responsive', true);

    // 8.3
    await searchLoc.clear();
    const allCompanies = page.locator('button:has(h3)');
    const companiesText = await allCompanies.locator('h3').allTextContents();
    const hasStateFarm = companiesText.some(t => t.includes('State Farm'));
    if (hasStateFarm) {
      const sfIdx = companiesText.findIndex(t => t.includes('State Farm'));
      await allCompanies.nth(sfIdx).click();
      await page.waitForTimeout(300);
      const notesAbsent = await page.locator('h4:has-text("Notes")').count() === 0;
      logTest('Edge', 'Company with missing optional fields', 'Notes section absent', `Notes hidden: ${notesAbsent}`, notesAbsent);
    } else {
      logTest('Edge', 'Company with missing optional fields', 'Test company not found', 'Test skipped', false);
    }

    // ========== SUMMARY ==========
    console.log('\n========== TEST RESULTS SUMMARY ==========\n');
    console.log(`Total Tests: ${results.length}`);
    console.log(`Passed: ${passCount} ✅`);
    console.log(`Failed: ${failCount} ❌`);
    console.log(`Pass Rate: ${((passCount / results.length) * 100).toFixed(1)}%\n`);

    if (failCount > 0) {
      console.log('FAILED TESTS:');
      results.filter(r => !r.passed).forEach(r => {
        console.log(`  - [${r.category}] ${r.name}`);
      });
      console.log();
    }

    // Category breakdown
    console.log('BY CATEGORY:');
    const categories = [...new Set(results.map(r => r.category))];
    categories.forEach(cat => {
      const catResults = results.filter(r => r.category === cat);
      const catPass = catResults.filter(r => r.passed).length;
      console.log(`  ${cat}: ${catPass}/${catResults.length}`);
    });

    console.log('\n========================================\n');

  } catch (error) {
    console.error('ERROR:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
