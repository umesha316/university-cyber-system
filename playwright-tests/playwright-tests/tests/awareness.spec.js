// tests/awareness.spec.js
// Component: Security Awareness
// Based on: AwarenessDashboard.jsx, AwarenessArticlesPage.jsx, AwarenessQuizPage.jsx

const { test, expect } = require('@playwright/test');

async function login(page) {
  await page.goto('/login');
  await page.locator('input[type="email"]').fill('sewwandiu45@gmail.com');
  await page.locator('input[type="password"]').fill('Umesha@2002316');
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/(dashboard|admin)/, { timeout: 15000 });
}

test.describe('Security Awareness', () => {

  // ── Awareness Dashboard (/awareness) ─────────────────────────
  test.describe('Awareness Dashboard', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/awareness');
      await page.waitForLoadState('networkidle');
    });

    test('Awareness dashboard loads successfully', async ({ page }) => {
      await expect(page).toHaveURL(/.*\/awareness$/);
      await expect(page.locator('h1')).toContainText('Cyber Awareness');
    });

    test('Page subtitle is visible', async ({ page }) => {
      await expect(
        page.locator('p').filter({ hasText: /Learn about cybersecurity/i }).first()
      ).toBeVisible();
    });

    test('Articles card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'Articles' })).toBeVisible();
    });

    test('Browse Articles button links to /awareness/articles', async ({ page }) => {
      await expect(page.locator('a[href="/awareness/articles"]')).toBeVisible();
    });

    test('Video Resources card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'Video Resources' })).toBeVisible();
    });

    test('Quizzes card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'Quizzes' })).toBeVisible();
    });

    test('Take Quiz button links to /awareness/quiz', async ({ page }) => {
      await expect(page.locator('a[href="/awareness/quiz"]')).toBeVisible();
    });

    test('Training card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'Training' })).toBeVisible();
    });

    test('Awareness Assessment card is visible', async ({ page }) => {
      await expect(page.locator('h3').filter({ hasText: 'Awareness Assessment' })).toBeVisible();
    });

    test('Clicking Browse Articles navigates to articles page', async ({ page }) => {
      await page.locator('a[href="/awareness/articles"]').click();
      await expect(page).toHaveURL('/awareness/articles');
    });

    test('Clicking Take Quiz navigates to quiz page', async ({ page }) => {
      await page.locator('a[href="/awareness/quiz"]').click();
      await expect(page).toHaveURL('/awareness/quiz');
    });

  });

  // ── Awareness Articles (/awareness/articles) ──────────────────
  test.describe('Awareness Articles Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/awareness/articles');
      await page.waitForLoadState('networkidle');
    });

    test('Articles page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/awareness/articles');
      await expect(page.locator('h1')).toContainText('Awareness Articles');
    });

    test('Search input is visible and accepts input', async ({ page }) => {
      const search = page.locator('input[placeholder*="Search articles"]');
      await expect(search).toBeVisible();
      await search.fill('phishing');
      await expect(search).toHaveValue('phishing');
    });

  });

  // ── Awareness Quiz (/awareness/quiz) ──────────────────────────
  test.describe('Awareness Quiz Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/awareness/quiz');
      await page.waitForLoadState('networkidle');
    });

    test('Quiz page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/awareness/quiz');
      await expect(page.locator('h1')).toContainText('Awareness Quizzes');
    });

    test('Take Quiz button is visible if quizzes are loaded', async ({ page }) => {
      await page.waitForTimeout(2000);
      const takeBtn = page.locator('button').filter({ hasText: /Take Quiz|Start Quiz/i });
      const count = await takeBtn.count();
      if (count > 0) {
        await expect(takeBtn.first()).toBeVisible();
      } else {
        // No quizzes in DB — page still loaded correctly
        await expect(page.locator('h1')).toContainText('Awareness Quizzes');
      }
    });

  });

  // ── Awareness Training (/awareness/training) ──────────────────
  test.describe('Awareness Training Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/awareness/training');
      await page.waitForLoadState('networkidle');
    });

    test('Training page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/awareness/training');
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

  // ── Academic Integrity (/awareness/integrity) ─────────────────
  test.describe('Academic Integrity Page', () => {

    test.beforeEach(async ({ page }) => {
      await login(page);
      await page.goto('/awareness/integrity');
      await page.waitForLoadState('networkidle');
    });

    test('Academic Integrity page loads successfully', async ({ page }) => {
      await expect(page).toHaveURL('/awareness/integrity');
      await expect(page.locator('h1, h2').first()).toBeVisible();
    });

  });

});