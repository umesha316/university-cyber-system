# Playwright Testing – Setup & Run Guide
## IT3040 Cybersecurity Project

---

## Step 1: Install Playwright (one time only)

Open your terminal inside your **React project root** (where `package.json` is):

```bash
npm install --save-dev @playwright/test
npx playwright install chromium
```

---

## Step 2: Copy Test Files into Your Project

Copy the following files into your React project:

```
your-project/
├── playwright.config.js        ← copy this
└── tests/
    ├── incident.spec.js         ← copy this
    ├── awareness.spec.js        ← copy this
    ├── risk.spec.js             ← copy this
    └── ethical.spec.js          ← copy this
```

---

## Step 3: Start Your React App

In one terminal, start your dev server:

```bash
npm start
```

Make sure it runs on **http://localhost:3000**

---

## Step 4: Run the Tests

Open a **second terminal** in your project root and run:

### Run ALL tests (all 4 components):
```bash
npx playwright test
```

### Run ONE component at a time:
```bash
npx playwright test tests/incident.spec.js
npx playwright test tests/awareness.spec.js
npx playwright test tests/risk.spec.js
npx playwright test tests/ethical.spec.js
```

### Run with browser visible (good for demo/viva):
```bash
npx playwright test --headed
```

---

## Step 5: View the HTML Report

After running tests, open the visual report:

```bash
npx playwright show-report
```

This opens a browser showing which tests passed ✅ and failed ❌.

---

## ⚠️ Important: Route Names

The tests use these routes by default:
| Component   | Expected Route |
|-------------|---------------|
| Incident    | `/incidents`  |
| Awareness   | `/awareness`  |
| Risk        | `/risk`       |
| Ethical     | `/ethical`    |

**If your routes are different**, open `playwright.config.js` and update `baseURL`, then update the `page.goto('/your-route')` line in each test file.

---

## For the Viva Demo

1. Run `npm start` → app is running
2. Run `npx playwright test --headed` → browser opens, tests run live
3. Run `npx playwright show-report` → show the results report

This covers: ✅ Automated Testing Tool requirement for all 4 components
