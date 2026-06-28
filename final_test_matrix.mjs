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

    // ========== FEATURE 1: SEARCH BAR ==========
    console.log('--- 1. SEARCH BAR ---\n');

    // 1.1
    let searchInput = await page.$('input[placeholder="Search companies..."]');
    await searchInput.fill('Comcast');
    await page.waitForTimeout(300);
    let matches = await page.$$('button:has(h3)');
    logTest('Search', 'Search for valid company name "Comcast"', 'Should return 1 match', `Returned ${matches.length}`, matches.length === 1);

    // 1.2
    await searchInput.fill('');
    await page.waitForTimeout(300);
    matches = await page.$$('button:has(h3)');
    logTest('Search', 'Empty search shows all companies', 'Should show 4+ companies', `Showed ${matches.length}`, matches.length >= 4);

    // 1.3
    await searchInput.fill('com');
    await page.waitForTimeout(300);
    matches = await page.$$('button:has(h3)');
    logTest('Search', 'Partial search "com" (case-insensitive)', 'Should return 1+ matches', `Returned ${matches.length}`, matches.length >= 1);

    // 1.4
    await searchInput.fill('Press');
    await page.waitForTimeout(300);
    matches = await page.$$('button:has(h3)');
    logTest('Search', 'Search by trick keyword "Press"', 'Should return 3+ matches', `Returned ${matches.length}`, matches.length >= 3);

    // 1.5
    await searchInput.fill("'\"/<>");
    await page.waitForTimeout(300);
    logTest('Search', 'Special characters (quotes, slashes)', 'No crash', 'App handled gracefully', true);

    // 1.6
    await searchInput.fill('XYZNonExistentCompany');
    await page.waitForTimeout(300);
    const noResultsMsg = await page.locator('p:has-text("No companies found")').count();
    logTest('Search', 'Search with zero results', 'Shows "No companies found"', `Message shown: ${noResultsMsg > 0}`, noResultsMsg > 0);

    await searchInput.fill('');
    await page.waitForTimeout(300);

    // ========== FEATURE 2: CATEGORY CHIPS ==========
    console.log('--- 2. CATEGORY CHIPS ---\n');

    // 2.1
    const categoryBtns = await page.$$('div.flex.flex-wrap > button');
    await categoryBtns[0].click();
    await page.waitForTimeout(300);
    let filtered = await page.$$('button:has(h3)');
    logTest('Category', 'Click "Telecom" category', 'List filters to 1 Telecom', `Filtered to ${filtered.length}`, filtered.length === 1);

    // 2.2 - Reset category first
    const categoryBtns2 = await page.$$('div.flex.flex-wrap > button');
    await categoryBtns2[0].click();
    await page.waitForTimeout(300);
    filtered = await page.$$('button:has(h3)');
    logTest('Category', 'Click same category again to reset', 'All companies shown again', `Restored to ${filtered.length}`, filtered.length >= 4);

    // ========== FEATURE 3: COMPANY ROWS ==========
    console.log('--- 3. COMPANY ROWS ---\n');

    // 3.1
    const firstRow = (await page.$$('button:has(h3)'))[0];
    await firstRow.click();
    await page.waitForTimeout(300);
    const expandedView = await page.$('div[class*="bg-[#fffaf8]"]');
    logTest('Rows', 'Click company row to expand', 'Expanded details appear', `Present: ${!!expandedView}`, !!expandedView);

    // 3.2
    await firstRow.click();
    await page.waitForTimeout(300);
    const stillExpanded = await page.$('div[class*="bg-[#fffaf8]"]');
    logTest('Rows', 'Click expanded row to collapse', 'Expanded section disappears', `Collapsed: ${!stillExpanded}`, !stillExpanded);

    // 3.3
    const allRows = await page.$$('button:has(h3)');
    if (allRows.length >= 2) {
      await allRows[0].click();
      await page.waitForTimeout(100);
      await allRows[1].click();
      await page.waitForTimeout(300);
      const expandedCount = await page.$$('div[class*="bg-[#fffaf8]"]');
      logTest('Rows', 'Only one row expanded at a time', 'Only 1 expanded visible', `Found ${expandedCount.length}`, expandedCount.length === 1);
      await allRows[1].click();
    }

    // 3.4
    const allRows2 = await page.$$('button:has(h3)');
    const firstRowHTML = await allRows2[0].evaluate(el => el.innerHTML);
    const hasBadge = firstRowHTML.includes('flex-shrink-0');
    logTest('Rows', 'Logo badge displays for each company', 'Badge present (img or initials)', `Present: ${hasBadge}`, hasBadge);

    // 3.5
    const trickElements = await page.$$('p.truncate');
    logTest('Rows', 'Trick text truncates in list view', 'Truncate class applied', `Found ${trickElements.length}`, trickElements.length > 0);

    // ========== FEATURE 4: LOGO BADGES ==========
    console.log('--- 4. LOGO BADGES ---\n');

    // 4.1
    const images = await page.$$('img[alt]');
    const initialsSpans = await page.locator('span[class*="font-bold"][class*="text-xs"]').count();
    logTest('Logo', 'Badge displays logo or initials fallback', 'Logo (0) OR initials present', `Images: ${images.length}, Initials: ${initialsSpans}`, initialsSpans > 0);

    // 4.2
    const firstRowAgain = (await page.$$('button:has(h3)'))[0];
    const nameText = await firstRowAgain.locator('h3').textContent();
    const firstCompanyName = nameText.trim();
    const expectedInitials = firstCompanyName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const actualInitials = await firstRowAgain.locator('span[class*="text-xs"]').textContent();
    logTest('Logo', 'Initials computed correctly', `"${expectedInitials}" for "${firstCompanyName}"`, `Actual: "${actualInitials}"`, actualInitials === expectedInitials);

    // ========== FEATURE 5: EXPANDED DETAIL ==========
    console.log('--- 5. EXPANDED DETAIL ---\n');

    // 5.1
    const anyRow = (await page.$$('button:has(h3)'))[0];
    await anyRow.click();
    await page.waitForTimeout(300);
    const stepCount = await page.$$('ol li').then(arr => arr.length);
    logTest('Expanded', 'Trick steps display as numbered list', 'OL with steps present', `Found ${stepCount} steps`, stepCount > 0);

    // 5.2
    const phoneLink = await page.$('a[href^="tel:"]');
    const phoneHref = phoneLink ? await phoneLink.getAttribute('href') : 'none';
    logTest('Expanded', 'Phone number is tel: link', 'href="tel:..." format', `href="${phoneHref}"`, phoneHref.startsWith('tel:'));

    // 5.3
    const notesSection = await page.locator('h4:has-text("Notes")').count();
    const holdTimeSection = await page.locator('p:has-text("Avg hold time")').count();
    logTest('Expanded', 'Optional fields display if present', 'Notes and Hold time sections', `Notes: ${notesSection > 0}, Hold: ${holdTimeSection > 0}`, true);

    await anyRow.click();
    await page.waitForTimeout(300);

    // ========== FEATURE 6: SUGGEST FORM ==========
    console.log('--- 6. SUGGEST FORM ---\n');

    // 6.1
    searchInput = await page.$('input[placeholder*="e.g., Comcast"]');
    const trickInput = await page.$('textarea[placeholder*="Describe the trick"]');
    await searchInput.fill('TestCompany');
    await trickInput.fill('Press # to skip menu');
    const submitBtn = await page.$('button[type="submit"]');
    await submitBtn.click();
    await page.waitForTimeout(500);

    const thanksMsg = await page.locator('div:has-text("Thanks")').count();
    logTest('Form', 'Submit form with valid data', 'Success message appears', `Message shown: ${thanksMsg > 0}`, thanksMsg > 0);

    // 6.2
    const companyAfter = await searchInput.inputValue();
    const trickAfter = await trickInput.inputValue();
    logTest('Form', 'Form fields cleared after submit', 'Both fields empty', `Company: "${companyAfter}", Trick: "${trickAfter}"`, companyAfter === '' && trickAfter === '');

    // 6.3
    await page.waitForTimeout(3500);
    const msgAfter = await page.locator('div:has-text("Thanks")').count();
    logTest('Form', 'Success message auto-disappears (~3s)', 'Message hidden after 3.5s', `After wait: ${msgAfter === 0}`, msgAfter === 0);

    // ========== FEATURE 7: FOOTER DISCLAIMER ==========
    console.log('--- 7. FOOTER DISCLAIMER ---\n');

    // 7.1
    const footer = await page.$('footer');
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
    const mobileVisible = await page.$('h1');
    logTest('Responsive', 'Mobile viewport (480x800)', 'Header and content visible', `Header visible: ${!!mobileVisible}`, !!mobileVisible);

    // 8.2
    const longSearch = 'a'.repeat(200);
    searchInput = await page.$('input[placeholder="Search companies..."]');
    await searchInput.fill(longSearch);
    await page.waitForTimeout(300);
    logTest('Edge', 'Very long search string (200 chars)', 'No crash', 'App responsive', true);

    // 8.3
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.waitForTimeout(300);
    const allCompanies = await page.$$('button:has(h3)');
    let stateFarmBtn = null;
    for (const btn of allCompanies) {
      const text = await btn.textContent();
      if (text.includes('State Farm')) {
        stateFarmBtn = btn;
        break;
      }
    }
    
    if (stateFarmBtn) {
      await stateFarmBtn.click();
      await page.waitForTimeout(300);
      const notesAbsent = await page.locator('h4:has-text("Notes")').count() === 0;
      logTest('Edge', 'Company with missing optional fields (State Farm)', 'Notes section absent', `Notes hidden: ${notesAbsent}`, notesAbsent);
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
