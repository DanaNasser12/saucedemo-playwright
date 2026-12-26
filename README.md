# SauceDemo Test Automation with Playwright

COMP438 Software Testing, Birzeit University
QA Automation Tools Group Project

Automated end-to-end tests for [SauceDemo](https://www.saucedemo.com) using [Playwright](https://playwright.dev).

## Team

| # | Name | Student ID | Test file |
|---|------|------------|-----------|
| 1 | Dana Nasser | ... | `tests/dana.spec.js` |
| 2 | ... | ... | `tests/....spec.js` |
| 3 | ... | ... | `tests/....spec.js` |
| 4 | ... | ... | `tests/....spec.js` |
| 5 | ... | ... | `tests/....spec.js` |

## Requirements

- **Node.js**: latest 22.x, 24.x or 26.x (LTS recommended), from [nodejs.org](https://nodejs.org)
- **Git**, from [git-scm.com](https://git-scm.com)
- **OS**: Windows 11+, macOS 14+, or Ubuntu 22.04+ / Debian 12+

Check your versions:

```
node -v
npm -v
git --version
```

## Setup

1. Clone the repository:

```
git clone https://github.com/DanaNasser12/saucedemo-playwright.git
cd saucedemo-playwright
```

2. Install the project dependencies:

```
npm install
```

3. Install the Playwright browsers:

```
npx playwright install
```

## Running the tests

Run all tests (Chromium, Firefox and WebKit):

```
npx playwright test
```

Run only one student's file:

```
npx playwright test tests/dana.spec.js
```

Run on one browser only:

```
npx playwright test --project=chromium
```

Run in UI mode (watch the tests step by step):

```
npx playwright test --ui
```

## Viewing the results

Open the HTML report of the last run:

```
npx playwright show-report
```

Press `Ctrl + C` in the terminal to close the report.

## Test cases

| TC ID | Student Name & ID | Scenario | Steps | Expected Result |
|-------|-------------------|----------|-------|-----------------|
| TC-01 | ... | ... | ... | ... |
| TC-02 | ... | ... | ... | ... |
| TC-03 | ... | ... | ... | ... |
| TC-04 | ... | ... | ... | ... |
| TC-05 | ... | ... | ... | ... |
| TC-06 | ... | ... | ... | ... |
| TC-07 | ... | ... | ... | ... |
| TC-08 | ... | ... | ... | ... |
| TC-09 | ... | ... | ... | ... |
| TC-10 | ... | ... | ... | ... |

## Project structure

```
saucedemo-playwright/
├── pages/                  # page objects (one file per SauceDemo page)
│   ├── LoginPage.js        # shared: login page
│   └── InventoryPage.js    # shared: products page
├── tests/                  # one test file per student
├── playwright.config.js    # Playwright settings (browsers, reporter)
├── package.json            # project dependencies
├── .gitignore              # files Git should not upload
└── README.md               # this file
```

## How we write tests (Page Object Model)

We use the **Page Object Model (POM)**: each SauceDemo page has its own file in `pages/` with its **locators** (how to find elements) and **actions** (what a user can do). Tests call these actions instead of writing locators.

### Shared page objects

**`LoginPage.js`**

| Method | What it does |
|--------|--------------|
| `goto()` | Opens https://www.saucedemo.com/ |
| `login(username, password)` | Types the username and password, then clicks Login |

**`InventoryPage.js`** (products page)

| Method / property | What it does |
|-------------------|--------------|
| `sortBy(option)` | Sorts products: `'az'`, `'za'`, `'lohi'` (price low to high), `'hilo'` (price high to low) |
| `getPrices()` | Returns all prices as numbers |
| `getNames()` | Returns all product names in order |
| `getProductAt(index)` | Returns `{ name, price }` of one product (0 = first) |
| `openProductAt(index)` | Opens a product's details page |
| `addToCart(productId)` | Adds a product, e.g. `'sauce-labs-backpack'` |
| `goToCart()` | Opens the cart page |
| `cartBadge` | The number on the cart icon |

### Test file template

If all your tests start logged in as `standard_user`, log in once in `beforeEach`:

```js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

let loginPage;
let inventoryPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  inventoryPage = new InventoryPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('TC-xx: my first test', async () => {
  // your steps and checks here
});
```

If a test needs a **different user** (e.g. `locked_out_user`), don't use this `beforeEach`. Call `loginPage.login(...)` inside that test instead.

### POM rules

- Put **locators only in page files**, never directly in tests.
- Put the **checks (`expect`) in the tests**.
- Need a page that doesn't exist yet (e.g. cart, checkout)? Create it in `pages/` (e.g. `pages/CartPage.js`) for your feature.
- **Don't edit `LoginPage.js` or `InventoryPage.js` without telling the group first**: every test depends on them.

## Team rules

- Each student writes their 2 tests in **their own file** in `tests/`, named after them (e.g. `tests/dana.spec.js`).
- Do not edit other students' files or `playwright.config.js` without telling the group.
- Always get the latest version **before** uploading:

```
git pull
```

- Then upload only your own file:

```
git add tests/yourname.spec.js
git commit -m "Add my test cases"
git push
```

- If `git push` is rejected, run `git pull` first, then push again.
