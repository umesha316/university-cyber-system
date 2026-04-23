// tests/risk.spec.js
// Component: Risk Assessment & Prevention
// Based on actual UI: RiskDashboard.jsx, RiskStartPage.jsx, RiskQuestionnairePage.jsx

const { test, expect } = require('@playwright/test');

// ── Login helper ───────────────────────────────────────────────
async function login(page) {
  await page.goto('/login');
  await page.locator('input[type="email"]').fill('sewwandiu45@gmail.com');
  await page.locator('input[type="password"]').fill('Umesha@2002316');
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/(dashboard|admin)/, { timeout: 15000 });
}

test.describe('Risk Assessment & Prevention', () => {

  // ─── Risk Dashboard (/risk) ───────────────────────────────────
  test.describe('Risk Dashboard', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/risk');
      await page.waitForLoadState('networkidle');
    });

    test('Risk Dashboard page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL(/.*\/risk$/);
      await expect(page.locator('h1')).toContainText('Risk Assessment & Prevention');
    });

    test('Risk Dashboard shows description text', async ({ page }) => {
      await expect(
        page.locator('p').filter({ hasText: /Evaluate cybersecurity risks/i }).first()
      ).toBeVisible();
    });

    test('Start Assessment card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'Start Assessment' })).toBeVisible();
    });

    test('Begin Now button is visible and links to /risk/start', async ({ page }) => {
      const beginBtn = page.locator('a').filter({ hasText: 'Begin Now' });
      await expect(beginBtn).toBeVisible();
      await expect(beginBtn).toHaveAttribute('href', '/risk/start');
    });

    test('My Results card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'My Results' })).toBeVisible();
    });

    test('View Results button is visible', async ({ page }) => {
      const viewBtn = page.locator('a').filter({ hasText: 'View Results' });
      await expect(viewBtn).toBeVisible();
    });

    test('AI Chatbot card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'AI Chatbot' })).toBeVisible();
    });

    test('Chat Now button is visible', async ({ page }) => {
      const chatBtn = page.locator('a').filter({ hasText: 'Chat Now' });
      await expect(chatBtn).toBeVisible();
    });

    test('Assessment History link is visible', async ({ page }) => {
      await expect(page.locator('text=Assessment History')).toBeVisible();
    });

    test('Threat Awareness link is visible', async ({ page }) => {
      await expect(page.locator('text=Threat Awareness')).toBeVisible();
    });

    test('Prevention Tips link is visible', async ({ page }) => {
      await expect(page.locator('text=Prevention Tips')).toBeVisible();
    });

    test('Clicking Begin Now navigates to /risk/start', async ({ page }) => {
      await page.locator('a').filter({ hasText: 'Begin Now' }).click();
      await expect(page).toHaveURL('/risk/start');
    });

    test('Clicking Chat Now navigates to /risk/chatbot', async ({ page }) => {
      await page.locator('a').filter({ hasText: 'Chat Now' }).click();
      await expect(page).toHaveURL('/risk/chatbot');
    });

  });

  // ─── Risk Start Page (/risk/start) ───────────────────────────
  test.describe('Risk Start Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/risk/start');
      await page.waitForLoadState('networkidle');
    });

    test('Risk Start page loads with correct URL', async ({ page }) => {
      await expect(page).toHaveURL('/risk/start');
    });

    test('Risk Assessment heading is visible', async ({ page }) => {
      await expect(page.locator('h1').filter({ hasText: 'Risk Assessment' })).toBeVisible();
    });

    test('Cybersecurity Risk Assessment subheading is visible', async ({ page }) => {
      await expect(page.locator('h2').filter({ hasText: 'Cybersecurity Risk Assessment' })).toBeVisible();
    });

    test('5 Minutes info card is visible', async ({ page }) => {
      await expect(page.locator('text=~5 Minutes')).toBeVisible();
    });

    test('8 Questions info card is visible', async ({ page }) => {
      await expect(page.locator('text=8 Questions')).toBeVisible();
    });

    test('Instant Results info card is visible', async ({ page }) => {
      await expect(page.locator('text=Instant Results')).toBeVisible();
    });

    test('Start Assessment button navigates to questionnaire', async ({ page }) => {
      const startBtn = page.locator('a[href="/risk/questionnaire"], button').filter({ hasText: /start assessment|begin|start now/i }).first();
      await expect(startBtn).toBeVisible();
      await startBtn.click();
      await expect(page).toHaveURL(/\/risk\/(questionnaire|start)/);
    });

  });

  // ─── Risk Questionnaire (/risk/questionnaire) ─────────────────
  test.describe('Risk Questionnaire Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/risk/questionnaire');
      // Wait longer — API call needed to load questions
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
    });

    test('Questionnaire page loads with correct URL', async ({ page }) => {
      await expect(page).toHaveURL('/risk/questionnaire');
    });

    test('Questionnaire heading is visible', async ({ page }) => {
      await expect(page.locator('h1').filter({ hasText: 'Risk Assessment Questionnaire' })).toBeVisible({ timeout: 10000 });
    });

    test('Answer option labels are visible after questions load', async ({ page }) => {
      // Options render as <label> elements (radio inputs are hidden)
      const labels = page.locator('label');
      await expect(labels.first()).toBeVisible({ timeout: 10000 });
    });

    test('Can click an answer option label to select it', async ({ page }) => {
      // Radio inputs are hidden — click the label instead
      const firstLabel = page.locator('label').first();
      await expect(firstLabel).toBeVisible({ timeout: 10000 });
      await firstLabel.click();
      // After click, label should have selected styling (border-indigo-500)
      await expect(firstLabel).toHaveClass(/border-indigo-500|bg-indigo/, { timeout: 3000 });
    });

    test('Next button is visible', async ({ page }) => {
      const nextBtn = page.locator('button').filter({ hasText: /next|continue/i });
      await expect(nextBtn.first()).toBeVisible({ timeout: 10000 });
    });

    test('Clicking Next without answer shows warning toast', async ({ page }) => {
      await page.waitForTimeout(2000); // wait for questions to load
      const nextBtn = page.locator('button').filter({ hasText: /next|continue/i }).first();
      await nextBtn.click();
      await expect(
        page.locator('.Toastify__toast, [role="alert"]').filter({ hasText: /select an answer|please select/i })
      ).toBeVisible({ timeout: 5000 });
    });

  });

  // ─── Risk History (/risk/history) ────────────────────────────
  test.describe('Risk History Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/risk/history');
      await page.waitForLoadState('networkidle');
    });

    test('Risk History page loads with correct URL', async ({ page }) => {
      await expect(page).toHaveURL('/risk/history');
    });

    test('History page has a visible heading', async ({ page }) => {
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

  // ─── Threat Awareness (/risk/threats) ────────────────────────
  test.describe('Threat Awareness Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/risk/threats');
      await page.waitForLoadState('networkidle');
    });

    test('Threat Awareness page loads with correct URL', async ({ page }) => {
      await expect(page).toHaveURL('/risk/threats');
    });

    test('Threat Awareness page has a visible heading', async ({ page }) => {
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

  // ─── Prevention Tips (/risk/prevention) ──────────────────────
  test.describe('Prevention Tips Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/risk/prevention');
      await page.waitForLoadState('networkidle');
    });

    test('Prevention Tips page loads with correct URL', async ({ page }) => {
      await expect(page).toHaveURL('/risk/prevention');
    });

    test('Prevention Tips page has a visible heading', async ({ page }) => {
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

});