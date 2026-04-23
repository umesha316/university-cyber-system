# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: awareness.spec.js >> Security Awareness >> Awareness Dashboard >> Training card is visible
- Location: tests\awareness.spec.js:57:5

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button[type="submit"]')
    - locator resolved to <button type="submit" class="btn-primary">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]:
    - img [ref=e7]
    - heading "UniCyberGuard" [level=1] [ref=e9]
    - paragraph [ref=e10]: Sign in to your security dashboard
  - generic [ref=e11]:
    - generic [ref=e12]:
      - generic [ref=e13]:
        - generic [ref=e14]: Email Address
        - generic [ref=e15]:
          - img
          - textbox "you@university.edu" [ref=e16]: sewwandiu45@gmail.com
      - generic [ref=e17]:
        - generic [ref=e18]: Password
        - generic [ref=e19]:
          - img
          - textbox "Enter your password" [active] [ref=e20]: Umesha@2002316
          - button [ref=e21] [cursor=pointer]:
            - img [ref=e22]
      - button "Sign In" [ref=e25] [cursor=pointer]:
        - text: Sign In
        - img [ref=e26]
    - paragraph [ref=e29]:
      - text: Don't have an account?
      - link "Create account" [ref=e30] [cursor=pointer]:
        - /url: /register
  - paragraph [ref=e31]: SECURED BY UNICYBERGUARD © 2025
```

# Test source

```ts
  1   | // tests/awareness.spec.js
  2   | // Component: Security Awareness
  3   | // Based on: AwarenessDashboard.jsx, AwarenessArticlesPage.jsx, AwarenessQuizPage.jsx
  4   | 
  5   | const { test, expect } = require('@playwright/test');
  6   | 
  7   | async function login(page) {
  8   |   await page.goto('/login');
  9   |   await page.locator('input[type="email"]').fill('sewwandiu45@gmail.com');
  10  |   await page.locator('input[type="password"]').fill('Umesha@2002316');
> 11  |   await page.locator('button[type="submit"]').click();
      |                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
  12  |   await page.waitForURL(/\/(dashboard|admin)/, { timeout: 15000 });
  13  | }
  14  | 
  15  | test.describe('Security Awareness', () => {
  16  | 
  17  |   // ── Awareness Dashboard (/awareness) ─────────────────────────
  18  |   test.describe('Awareness Dashboard', () => {
  19  | 
  20  |     test.beforeEach(async ({ page }) => {
  21  |       await login(page);
  22  |       await page.goto('/awareness');
  23  |       await page.waitForLoadState('networkidle');
  24  |     });
  25  | 
  26  |     test('Awareness dashboard loads successfully', async ({ page }) => {
  27  |       await expect(page).toHaveURL(/.*\/awareness$/);
  28  |       await expect(page.locator('h1')).toContainText('Cyber Awareness');
  29  |     });
  30  | 
  31  |     test('Page subtitle is visible', async ({ page }) => {
  32  |       await expect(
  33  |         page.locator('p').filter({ hasText: /Learn about cybersecurity/i }).first()
  34  |       ).toBeVisible();
  35  |     });
  36  | 
  37  |     test('Articles card is visible', async ({ page }) => {
  38  |       await expect(page.locator('h3').filter({ hasText: 'Articles' })).toBeVisible();
  39  |     });
  40  | 
  41  |     test('Browse Articles button links to /awareness/articles', async ({ page }) => {
  42  |       await expect(page.locator('a[href="/awareness/articles"]')).toBeVisible();
  43  |     });
  44  | 
  45  |     test('Video Resources card is visible', async ({ page }) => {
  46  |       await expect(page.locator('h3').filter({ hasText: 'Video Resources' })).toBeVisible();
  47  |     });
  48  | 
  49  |     test('Quizzes card is visible', async ({ page }) => {
  50  |       await expect(page.locator('h3').filter({ hasText: 'Quizzes' })).toBeVisible();
  51  |     });
  52  | 
  53  |     test('Take Quiz button links to /awareness/quiz', async ({ page }) => {
  54  |       await expect(page.locator('a[href="/awareness/quiz"]')).toBeVisible();
  55  |     });
  56  | 
  57  |     test('Training card is visible', async ({ page }) => {
  58  |       await expect(page.locator('h3').filter({ hasText: 'Training' })).toBeVisible();
  59  |     });
  60  | 
  61  |     test('Awareness Assessment card is visible', async ({ page }) => {
  62  |       await expect(page.locator('h3').filter({ hasText: 'Awareness Assessment' })).toBeVisible();
  63  |     });
  64  | 
  65  |     test('Clicking Browse Articles navigates to articles page', async ({ page }) => {
  66  |       await page.locator('a[href="/awareness/articles"]').click();
  67  |       await expect(page).toHaveURL('/awareness/articles');
  68  |     });
  69  | 
  70  |     test('Clicking Take Quiz navigates to quiz page', async ({ page }) => {
  71  |       await page.locator('a[href="/awareness/quiz"]').click();
  72  |       await expect(page).toHaveURL('/awareness/quiz');
  73  |     });
  74  | 
  75  |   });
  76  | 
  77  |   // ── Awareness Articles (/awareness/articles) ──────────────────
  78  |   test.describe('Awareness Articles Page', () => {
  79  | 
  80  |     test.beforeEach(async ({ page }) => {
  81  |       await login(page);
  82  |       await page.goto('/awareness/articles');
  83  |       await page.waitForLoadState('networkidle');
  84  |     });
  85  | 
  86  |     test('Articles page loads successfully', async ({ page }) => {
  87  |       await expect(page).toHaveURL('/awareness/articles');
  88  |       await expect(page.locator('h1')).toContainText('Awareness Articles');
  89  |     });
  90  | 
  91  |     test('Search input is visible and accepts input', async ({ page }) => {
  92  |       const search = page.locator('input[placeholder*="Search articles"]');
  93  |       await expect(search).toBeVisible();
  94  |       await search.fill('phishing');
  95  |       await expect(search).toHaveValue('phishing');
  96  |     });
  97  | 
  98  |   });
  99  | 
  100 |   // ── Awareness Quiz (/awareness/quiz) ──────────────────────────
  101 |   test.describe('Awareness Quiz Page', () => {
  102 | 
  103 |     test.beforeEach(async ({ page }) => {
  104 |       await login(page);
  105 |       await page.goto('/awareness/quiz');
  106 |       await page.waitForLoadState('networkidle');
  107 |     });
  108 | 
  109 |     test('Quiz page loads successfully', async ({ page }) => {
  110 |       await expect(page).toHaveURL('/awareness/quiz');
  111 |       await expect(page.locator('h1')).toContainText('Awareness Quizzes');
```