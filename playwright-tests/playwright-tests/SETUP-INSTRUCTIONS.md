# Playwright Testing – Setup & Run Guide
## IT3040 – Cybersecurity Project | 4 Components

---

## Folder Structure

```
playwright-tests/
├── tests/
│   ├── incident.spec.js     -> Incident Management tests
│   ├── awareness.spec.js    -> Security Awareness tests
│   ├── risk.spec.js         -> Risk Management tests
│   └── ethical.spec.js      -> Ethical Issues / Policy tests
├── playwright.config.js     -> Playwright configuration
├── package.json             -> npm scripts
└── SETUP-INSTRUCTIONS.md   -> This file
```

---

## Step 1 – Install Playwright (One Time Only)

Open terminal inside the `playwright-tests/` folder and run:

```bash
npm install
npx playwright install chromium
```

---

## Step 2 – Start Your React App

In a separate terminal, go to your main project and run:

```bash
npm start
```

Make sure your app runs on http://localhost:3000
Your app MUST be running before you run tests.

---

## Step 3 – Check Your Routes

Make sure your React Router routes match these paths:

| Component           | Expected URL Path |
|---------------------|-------------------|
| Incident Management | /incidents        |
| Security Awareness  | /awareness        |
| Risk Management     | /risk             |
| Ethical Issues      | /ethical          |

If your routes are different, open the spec file and change the page.goto() line.
Example: change await page.goto('/incidents') to await page.goto('/incident-management')

---

## Step 4 – Run the Tests

Run ALL 4 components together:
```bash
npm test
```

Run ONE component at a time:
```bash
npm run test:incident
npm run test:awareness
npm run test:risk
npm run test:ethical
```

Run with browser VISIBLE (best for viva demo):
```bash
npm run test:headed
```

---

## Step 5 – View the HTML Report

```bash
npm run report
```

This opens a browser with full pass/fail results for all tests.

---

## Common Fixes

Problem: All tests fail immediately
Fix: Make sure your React app is running on http://localhost:3000

Problem: "Cannot find element" errors  
Fix: Your buttons/inputs may have different text or class names.
Open the spec file and update the selector to match your actual HTML.
Example: if your button says "Log Incident" not "Report Incident", change:
  .filter({ hasText: /report|add|new incident/i })
  to:
  .filter({ hasText: /log incident/i })

Problem: Tests show as "skipped"
This is normal. Skipped means that element was not found (e.g. empty list).
Tests will run properly once your app has data.

---

## For the Viva – What to Show

1. Open terminal, show the test files
2. Run: npm run test:headed  (browser opens, tests run live)
3. Run: npm run report       (show the HTML results page)
4. Explain 1-2 tests briefly

---

## Git – Commit Your Tests

```bash
git add playwright-tests/
git commit -m "Add Playwright tests for Incident, Awareness, Risk and Ethical components"
git push
```

This satisfies the automated testing tool requirement in the assignment.
