# Instructor guide – Day 1, second hour

## Before students arrive

Open the project in VS Code, install dependencies and Chromium, then run `npm test`. Open SauceDemo in a normal browser and check that the public site is reachable. Keep a successful HTML report from your rehearsal for reference if classroom internet fails (a later run can replace the report, so copy the folder if needed).

## 60-minute live demonstration

| Time | Activity | What to show |
| --- | --- | --- |
| 00–08 | Introduce Playwright | Browser automation, test runner, configuration, locators and assertions |
| 08–20 | TC01 and TC02 | Open 01-login.spec.ts; explain Arrange/Act/Assert; run login test with `npx playwright test -g TC01 --headed`; then invalid login |
| 20–30 | TC03 | Show shared helper, cart badge, `test.step`, item count assertions |
| 30–38 | TC04 | Compare numeric prices with sorted expected data; explain why clicking alone is insufficient |
| 38–48 | TC05 | Demonstrate multi-page checkout; run all five in UI mode or headed mode |
| 48–56 | Failure analysis | Run `npm run demo:failure`; open failure report; inspect trace and screenshot; explain the intentionally wrong expectation |
| 56–60 | Student exercise / wrap-up | Ask students to propose a checkout validation test or reverse price sorting |

Optional: Use `npm run codegen` to record a login instead of typing TC01 from scratch. Generated interactions still need meaningful assertions and review.

## Student exercise (optional)

Design a negative checkout test: leave first name blank, fill last name and postal code, click Continue, then assert that a first-name-required error appears and checkout does not proceed. Ask students to identify preconditions, steps, test data, and expected results before coding.

## Discussion prompts

- Why does the invalid-login test pass when the user sees an error?
- Why do we use numeric sorting instead of JavaScript's default string sort?
- Why should tests not depend on one another?
- Does a failed assertion always mean that the software is defective?

## Real failure example: checkout locator strictness

Version 1.0.0 could fail after clicking the cart link because the shared product-name locator still matched six inventory products. Version 1.0.1 waits for the destination URL and title, then uses an array-based text assertion to verify exactly one product. Discuss why waiting for the expected application state is preferable to `waitForTimeout()`, and why a test failure is not necessarily an application defect.
