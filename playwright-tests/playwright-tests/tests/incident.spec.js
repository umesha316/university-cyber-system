// tests/incident.spec.js
// Component: Incident Management
// Based on: IncidentListPage.jsx, IncidentReportPage.jsx, IncidentHistoryPage.jsx

const { test, expect } = require('@playwright/test');

async function login(page) {
  await page.goto('/login');
  await page.locator('input[type="email"]').fill('sewwandiu45@gmail.com');
  await page.locator('input[type="password"]').fill('Umesha@2002316');
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/(dashboard|admin)/, { timeout: 15000 });
}

test.describe('Incident Management', () => {

  // ── Incident List (/incidents) ────────────────────────────────
  test.describe('Incident List Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/incidents');
      await page.waitForLoadState('networkidle');
    });

    test('Incident list page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL(/.*\/incidents$/);
      await expect(page.locator('h1')).toBeVisible();
    });

    test('Page heading shows My Incidents or All Incidents', async ({ page }) => {
      const h1 = page.locator('h1');
      await expect(h1).toContainText(/incidents/i);
    });

    test('Report Incident link is visible', async ({ page }) => {
      await expect(page.locator('a[href="/incidents/report"]')).toBeVisible();
    });

    test('Academic Violation link is visible', async ({ page }) => {
      await expect(page.locator('a[href="/incidents/academic"]')).toBeVisible();
    });

    test('Search input is visible and works', async ({ page }) => {
      const search = page.locator('input[placeholder*="Search by title"]');
      await expect(search).toBeVisible();
      await search.fill('test');
      await expect(search).toHaveValue('test');
    });

    test('Clicking Report Incident navigates to report page', async ({ page }) => {
      await page.locator('a[href="/incidents/report"]').click();
      await expect(page).toHaveURL('/incidents/report');
    });

  });

  // ── Incident Report (/incidents/report) ───────────────────────
  test.describe('Incident Report Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/incidents/report');
      await page.waitForLoadState('networkidle');
    });

    test('Report page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/incidents/report');
      await expect(page.locator('h1')).toContainText('Report Cyber Incident');
    });

    test('Title input is visible', async ({ page }) => {
      await expect(
        page.locator('input[placeholder*="phishing email"]')
      ).toBeVisible();
    });

    test('Incident type select dropdown is visible', async ({ page }) => {
      await expect(page.locator('select.form-input')).toBeVisible();
    });

    test('Severity buttons are visible (Low, Medium, High, Critical)', async ({ page }) => {
      await expect(page.locator('text=Low')).toBeVisible();
      await expect(page.locator('text=Medium')).toBeVisible();
      await expect(page.locator('text=High')).toBeVisible();
      await expect(page.locator('text=Critical')).toBeVisible();
    });

    test('Shows error toast when Next clicked with empty fields', async ({ page }) => {
      await page.locator('button').filter({ hasText: 'Next: Details →' }).click();
      await expect(
        page.locator('.Toastify__toast, [role="alert"]').filter({ hasText: /Fill required fields/i })
      ).toBeVisible({ timeout: 5000 });
    });

    test('Can fill Step 1 and proceed to Step 2', async ({ page }) => {
      // Fill title
      await page.locator('input[placeholder*="phishing email"]').fill('Test Incident Title');
      // Select type
      await page.locator('select.form-input').selectOption('PHISHING');
      // Click severity
      await page.locator('button').filter({ hasText: /^Low$/ }).first().click();
      // Next
      await page.locator('button').filter({ hasText: 'Next: Details →' }).click();
      // Step 2 — description textarea should appear
      await expect(
        page.locator('textarea[placeholder*="Describe what happened"]')
      ).toBeVisible({ timeout: 5000 });
    });

    test('Step 2 shows error when description is empty', async ({ page }) => {
      await page.locator('input[placeholder*="phishing email"]').fill('Test');
      await page.locator('select.form-input').selectOption('MALWARE');
      await page.locator('button').filter({ hasText: /^Medium$/ }).first().click();
      await page.locator('button').filter({ hasText: 'Next: Details →' }).click();
      await page.locator('button').filter({ hasText: 'Next: Evidence →' }).click();
      await expect(
        page.locator('.Toastify__toast, [role="alert"]').filter({ hasText: /description/i })
      ).toBeVisible({ timeout: 5000 });
    });

  });

  // ── Incident History (/incidents/history) ─────────────────────
  test.describe('Incident History Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/incidents/history');
      await page.waitForLoadState('networkidle');
    });

    test('History page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/incidents/history');
      await expect(page.locator('h1')).toContainText('My Incident History');
    });

  });

  // ── Academic Violation (/incidents/academic) ──────────────────
  test.describe('Academic Violation Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/incidents/academic');
      await page.waitForLoadState('networkidle');
    });

    test('Academic Violation page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/incidents/academic');
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

});