# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: awareness.spec.js >> Security Awareness >> Awareness Dashboard >> Clicking Browse Articles navigates to articles page
- Location: tests\awareness.spec.js:65:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('a[href="/awareness/articles"]') resolved to 2 elements:
    1) <a class="" href="/awareness/articles">…</a> aka getByRole('link', { name: 'Articles', exact: true })
    2) <a href="/awareness/articles">Browse Articles</a> aka getByRole('link', { name: 'Browse Articles' })

Call log:
  - waiting for locator('a[href="/awareness/articles"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - link "UniCyberGuard University Security Platform" [ref=e5] [cursor=pointer]:
      - /url: /dashboard
      - img [ref=e7]
      - generic [ref=e9]:
        - generic [ref=e10]: UniCyberGuard
        - generic [ref=e11]: University Security Platform
    - generic [ref=e12]:
      - button [ref=e13] [cursor=pointer]:
        - img [ref=e14]
      - button "umesha USER" [ref=e20] [cursor=pointer]:
        - generic [ref=e22]:
          - generic [ref=e23]: umesha
          - generic [ref=e24]: USER
        - img [ref=e25]
  - generic [ref=e27]:
    - complementary [ref=e28]:
      - link "My Profile" [ref=e29] [cursor=pointer]:
        - /url: /profile
        - img [ref=e30]
        - text: My Profile
      - generic [ref=e33]: Navigation
      - link "Dashboard" [ref=e36] [cursor=pointer]:
        - /url: /dashboard
        - img [ref=e37]
        - text: Dashboard
      - generic [ref=e43]:
        - link "Incidents" [ref=e44] [cursor=pointer]:
          - /url: /incidents/report
          - img [ref=e45]
          - text: Incidents
        - button [ref=e47] [cursor=pointer]:
          - img [ref=e48]
      - generic [ref=e50]:
        - generic [ref=e51]:
          - link "Awareness" [ref=e52] [cursor=pointer]:
            - /url: /awareness
            - img [ref=e53]
            - text: Awareness
          - button [ref=e56] [cursor=pointer]:
            - img [ref=e57]
        - generic [ref=e59]:
          - link "Dashboard" [ref=e60] [cursor=pointer]:
            - /url: /awareness
            - img [ref=e61]
            - text: Dashboard
          - link "Articles" [ref=e64] [cursor=pointer]:
            - /url: /awareness/articles
            - img [ref=e65]
            - text: Articles
          - link "Videos" [ref=e68] [cursor=pointer]:
            - /url: /awareness/videos
            - img [ref=e69]
            - text: Videos
          - link "Academic Integrity" [ref=e72] [cursor=pointer]:
            - /url: /awareness/integrity
            - img [ref=e73]
            - text: Academic Integrity
          - link "Quizzes" [ref=e76] [cursor=pointer]:
            - /url: /awareness/quiz
            - img [ref=e77]
            - text: Quizzes
          - link "Quiz Results" [ref=e80] [cursor=pointer]:
            - /url: /awareness/quiz/results
            - img [ref=e81]
            - text: Quiz Results
          - link "Training" [ref=e82] [cursor=pointer]:
            - /url: /awareness/training
            - img [ref=e83]
            - text: Training
      - generic [ref=e87]:
        - link "Ethical Review" [ref=e88] [cursor=pointer]:
          - /url: /ethical
          - img [ref=e89]
          - text: Ethical Review
        - button [ref=e93] [cursor=pointer]:
          - img [ref=e94]
      - generic [ref=e97]:
        - link "Risk Assessment" [ref=e98] [cursor=pointer]:
          - /url: /risk
          - img [ref=e99]
          - text: Risk Assessment
        - button [ref=e101] [cursor=pointer]:
          - img [ref=e102]
      - generic [ref=e105]:
        - link "Threat Awareness" [ref=e106] [cursor=pointer]:
          - /url: /risk/threats
          - img [ref=e107]
          - text: Threat Awareness
        - button [ref=e109] [cursor=pointer]:
          - img [ref=e110]
      - generic [ref=e113]:
        - link "AI Chatbot" [ref=e114] [cursor=pointer]:
          - /url: /risk/chatbot
          - img [ref=e115]
          - text: AI Chatbot
        - button [ref=e118] [cursor=pointer]:
          - img [ref=e119]
      - generic [ref=e122]: v1.0.0 • UniCyberGuard
    - main [ref=e123]:
      - generic [ref=e124]:
        - generic [ref=e126]:
          - heading "Cyber Awareness" [level=1] [ref=e127]
          - paragraph [ref=e128]: Learn about cybersecurity and academic integrity
        - generic [ref=e129]:
          - generic [ref=e130]:
            - img [ref=e132]
            - generic [ref=e135]:
              - heading "Articles" [level=3] [ref=e136]
              - paragraph [ref=e137]: Read curated cybersecurity articles and guides
            - link "Browse Articles" [ref=e138] [cursor=pointer]:
              - /url: /awareness/articles
          - generic [ref=e139]:
            - img [ref=e141]
            - generic [ref=e144]:
              - heading "Video Resources" [level=3] [ref=e145]
              - paragraph [ref=e146]: Watch training videos on cybersecurity topics
            - link "Watch Videos" [ref=e147] [cursor=pointer]:
              - /url: /awareness/videos
          - generic [ref=e148]:
            - img [ref=e150]
            - generic [ref=e153]:
              - heading "Academic Integrity" [level=3] [ref=e154]
              - paragraph [ref=e155]: University policies on honesty and exam conduct
            - link "View Guidelines" [ref=e156] [cursor=pointer]:
              - /url: /awareness/integrity
          - generic [ref=e157]:
            - img [ref=e159]
            - generic [ref=e162]:
              - heading "Quizzes" [level=3] [ref=e163]
              - paragraph [ref=e164]: Test your cybersecurity knowledge with quizzes
            - link "Take Quiz" [ref=e165] [cursor=pointer]:
              - /url: /awareness/quiz
          - generic [ref=e166]:
            - img [ref=e168]
            - generic [ref=e169]:
              - heading "Quiz Results" [level=3] [ref=e170]
              - paragraph [ref=e171]: View your past quiz scores and performance
            - link "View Results" [ref=e172] [cursor=pointer]:
              - /url: /awareness/quiz/results
          - generic [ref=e173]:
            - img [ref=e175]
            - generic [ref=e178]:
              - heading "Training" [level=3] [ref=e179]
              - paragraph [ref=e180]: Complete structured awareness training modules
            - link "Start Training" [ref=e181] [cursor=pointer]:
              - /url: /awareness/training
          - generic [ref=e182]:
            - generic [ref=e183]: TIMED
            - img [ref=e185]
            - generic [ref=e189]:
              - heading "Awareness Assessment" [level=3] [ref=e190]
              - paragraph [ref=e191]: Take the timed cyber awareness assessment to evaluate your knowledge
            - link "Take Assessment" [ref=e192] [cursor=pointer]:
              - /url: /awareness/assessment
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
  11  |   await page.locator('button[type="submit"]').click();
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
> 66  |       await page.locator('a[href="/awareness/articles"]').click();
      |                                                           ^ Error: locator.click: Error: strict mode violation: locator('a[href="/awareness/articles"]') resolved to 2 elements:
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
  112 |     });
  113 | 
  114 |     test('Take Quiz button is visible if quizzes are loaded', async ({ page }) => {
  115 |       await page.waitForTimeout(2000);
  116 |       const takeBtn = page.locator('button').filter({ hasText: /Take Quiz|Start Quiz/i });
  117 |       const count = await takeBtn.count();
  118 |       if (count > 0) {
  119 |         await expect(takeBtn.first()).toBeVisible();
  120 |       } else {
  121 |         // No quizzes in DB — page still loaded correctly
  122 |         await expect(page.locator('h1')).toContainText('Awareness Quizzes');
  123 |       }
  124 |     });
  125 | 
  126 |   });
  127 | 
  128 |   // ── Awareness Training (/awareness/training) ──────────────────
  129 |   test.describe('Awareness Training Page', () => {
  130 | 
  131 |     test.beforeEach(async ({ page }) => {
  132 |       await login(page);
  133 |       await page.goto('/awareness/training');
  134 |       await page.waitForLoadState('networkidle');
  135 |     });
  136 | 
  137 |     test('Training page loads successfully', async ({ page }) => {
  138 |       await expect(page).toHaveURL('/awareness/training');
  139 |       await expect(page.locator('h1, h2').first()).toBeVisible();
  140 |     });
  141 | 
  142 |   });
  143 | 
  144 |   // ── Academic Integrity (/awareness/integrity) ─────────────────
  145 |   test.describe('Academic Integrity Page', () => {
  146 | 
  147 |     test.beforeEach(async ({ page }) => {
  148 |       await login(page);
  149 |       await page.goto('/awareness/integrity');
  150 |       await page.waitForLoadState('networkidle');
  151 |     });
  152 | 
  153 |     test('Academic Integrity page loads successfully', async ({ page }) => {
  154 |       await expect(page).toHaveURL('/awareness/integrity');
  155 |       await expect(page.locator('h1, h2').first()).toBeVisible();
  156 |     });
  157 | 
  158 |   });
  159 | 
  160 | });
```