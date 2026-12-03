# Playwright QA Workshop – SauceDemo

A beginner-friendly TypeScript project for a one-hour live demonstration with fifth-year computer science students. The target is https://www.saucedemo.com/, a public practice shop. No real purchase is made.

## Version 1.0.1 – navigation and locator fix

TC05 previously failed because `inventory-item-name` briefly matched all six products on the inventory page after clicking the cart link. The updated test waits for the cart URL and title and uses a list assertion (`toHaveText(['Sauce Labs Backpack'])`) that retries until exactly one matching item is shown. Checkout pages also have explicit URL checks. TC03 and the shared successful-login helper have been hardened in the same way. No fixed delays or additional retries are used.

If you already installed version 1.0.0, copy the updated `tests/02-cart.spec.ts`, `tests/04-checkout.spec.ts` and `helpers/login.ts` into your existing project. The Playwright dependency is unchanged. Then run `npx playwright test -g TC05 --headed` followed by `npm run test:headed`.

## 1. Setup (before class)

Install Node.js 20 or newer (prefer an active LTS release) and VS Code. Extract this ZIP, open the `playwright-qa-demo` folder in VS Code and open a terminal in that folder. Run:

```bash
npm install
npm run setup
npm run test:list
npm test
```

On Linux, if browser system dependencies are missing, use `npx playwright install --with-deps chromium` (may require administrator permissions). Internet access is required for installation and the public demo site. The Playwright version is pinned for classroom consistency; no global installation is required. Verify all five tests before presenting. Dependencies and browser binaries are not bundled in this ZIP.

## 2. Live demo commands

| Command | Purpose |
| --- | --- |
| `npm run test:headed` | Execute the five scenarios, one at a time, with a visible browser |
| `npm run test:ui` | Explore and run tests interactively with UI Mode |
| `npx playwright test -g TC01 --headed` | Execute only the successful login |
| `npm run report` | Open the HTML report from a normal run |
| `npm run demo:failure` | Run the separate, intentionally failing scenario |
| `npm run report:failure` | Inspect the failure report, screenshot and trace |
| `npm run codegen` | Record browser actions and generate starter code |

Close report/UI windows (or stop the terminal process with Ctrl+C) before running other commands in the same terminal. You can also use a second terminal. The failure demo returns a nonzero exit code by design. The normal suite excludes it.

## 3. Project structure

```text
playwright-qa-demo/
├── package.json
├── playwright.config.ts
├── playwright.failure.config.ts
├── helpers/login.ts
├── tests/
│   ├── 01-login.spec.ts       # TC01 and TC02
│   ├── 02-cart.spec.ts        # TC03
│   ├── 03-sorting.spec.ts     # TC04
│   └── 04-checkout.spec.ts    # TC05
├── demo/intentional-failure.spec.ts
├── TEST_SCENARIOS.md
├── INSTRUCTOR_GUIDE.md
└── README.md
```

## 4. Teaching points

- Each test receives a fresh browser context from Playwright, so tests do not rely on previous test state.
- `getByTestId` is configured to use SauceDemo's `data-test` attributes. Locators identify elements; assertions verify behavior.
- `await` waits for asynchronous operations; Playwright also auto-waits for actionability and retries web assertions.
- The first test explicitly shows Arrange, Act, Assert. The other tests introduce reusable helpers and named steps.
- A failed test is a signal to investigate, not automatic proof of an application defect.
- The project uses direct, readable tests rather than a full Page Object Model, appropriate for a one-hour introductory demo.

## 5. References and validation

Playwright documentation: https://playwright.dev/docs/intro, https://playwright.dev/docs/test-configuration, https://playwright.dev/docs/trace-viewer.

The normal scenarios are designed to pass using the standard demo account; the separate failure scenario is designed to fail on the deliberately incorrect assertion. Version 1.0.1 was syntax-checked. The original suite passed four tests on the instructor’s machine; TC05 failed with a strict-mode violation. The revised suite has not been executed against the live site because network access is unavailable in the authoring environment. Run the preflight commands before class.
