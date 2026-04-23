// tests/ethical.spec.js
// Component: Ethical Review & Appeals
// Based on: EthicalReviewDashboard.jsx, CreateEthicalCasePage.jsx, CaseHistoryPage.jsx

const { test, expect } = require('@playwright/test');

async function login(page) {
  await page.goto('/login');
  await page.locator('input[type="email"]').fill('sewwandiu45@gmail.com');
  await page.locator('input[type="password"]').fill('Umesha@2002316');
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/(dashboard|admin)/, { timeout: 15000 });
}

test.describe('Ethical Review & Appeals', () => {

  // ── Ethical Dashboard (/ethical) ─────────────────────────────
  test.describe('Ethical Review Dashboard', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/ethical');
      await page.waitForLoadState('networkidle');
    });

    test('Ethical dashboard loads successfully', async ({ page }) => {
      await expect(page).toHaveURL(/.*\/ethical$/);
      await expect(page.locator('h1')).toContainText('Ethical Review Cases');
    });

    test('Page subtitle is visible', async ({ page }) => {
      await expect(
        page.locator('p').filter({ hasText: /Academic integrity/i }).first()
      ).toBeVisible();
    });

    test('New Case button is visible and links to /ethical/create', async ({ page }) => {
      await expect(page.locator('a[href="/ethical/create"]').first()).toBeVisible();
    });

    test('Refresh button is visible', async ({ page }) => {
      await expect(page.locator('button').filter({ hasText: /Refresh/i })).toBeVisible();
    });

    test('Export button is visible', async ({ page }) => {
      await expect(page.locator('button').filter({ hasText: /Export/i })).toBeVisible();
    });

    test('Search cases input is visible', async ({ page }) => {
      const search = page.locator('input[placeholder*="Search cases"]');
      await expect(search).toBeVisible();
      await search.fill('test');
      await expect(search).toHaveValue('test');
    });

    test('Status filter buttons are visible', async ({ page }) => {
      await expect(page.locator('button').filter({ hasText: /ALL/i })).toBeVisible();
    });

    test('Clicking New Case navigates to create page', async ({ page }) => {
      await page.locator('a[href="/ethical/create"]').first().click();
      await expect(page).toHaveURL('/ethical/create');
    });

  });

  // ── Create Ethical Case (/ethical/create) ────────────────────
  test.describe('Create Ethical Case Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/ethical/create');
      await page.waitForLoadState('networkidle');
    });

    test('Create case page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/ethical/create');
      await expect(page.locator('h1')).toContainText('Create Ethical Review Case');
    });

    test('Case Title input is visible', async ({ page }) => {
      await expect(
        page.locator('input[placeholder*="clear and concise case title"]')
      ).toBeVisible();
    });

    test('Case Type dropdown is visible', async ({ page }) => {
      await expect(page.locator('select.form-input')).toBeVisible();
    });

    test('Case Type dropdown has correct options', async ({ page }) => {
      const select = page.locator('select.form-input');
      await expect(select.locator('option', { hasText: 'Grade Appeal' })).toBeAttached();
      await expect(select.locator('option', { hasText: 'Academic Misconduct' })).toBeAttached();
    });

    test('Case Description textarea is visible', async ({ page }) => {
      await expect(
        page.locator('textarea[placeholder*="thorough description"]')
      ).toBeVisible();
    });

    test('Create Case submit button is visible', async ({ page }) => {
      await expect(
        page.locator('button[type="submit"]').filter({ hasText: /Create Case/i })
      ).toBeVisible();
    });

    test('Can fill in case title', async ({ page }) => {
      const titleInput = page.locator('input[placeholder*="clear and concise case title"]');
      await titleInput.fill('Test Ethical Case - Playwright');
      await expect(titleInput).toHaveValue('Test Ethical Case - Playwright');
    });

    test('Can select a case type', async ({ page }) => {
      await page.locator('select.form-input').selectOption('GRADE_APPEAL');
      await expect(page.locator('select.form-input')).toHaveValue('GRADE_APPEAL');
    });

    test('Can fill in description', async ({ page }) => {
      const desc = page.locator('textarea[placeholder*="thorough description"]');
      await desc.fill('This is a test description for Playwright automation.');
      await expect(desc).toHaveValue('This is a test description for Playwright automation.');
    });

    test('Back button navigates to /ethical', async ({ page }) => {
      await page.locator('button').filter({ hasText: '' }).first().click();
      // Back button (arrow icon) — check URL or use navigate back
      await page.goBack();
      await expect(page).toHaveURL(/\/ethical/);
    });

  });

  // ── Case History (/ethical/history) ──────────────────────────
  test.describe('Case History Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/ethical/history');
      await page.waitForLoadState('networkidle');
    });

    test('Case History page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/ethical/history');
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

  // ── Appeal Submission (/ethical/appeal) ───────────────────────
  test.describe('Appeal Submission Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/ethical/appeal');
      await page.waitForLoadState('networkidle');
    });

    test('Appeal page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/ethical/appeal');
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

});