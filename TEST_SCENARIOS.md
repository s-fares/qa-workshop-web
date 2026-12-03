# Test scenarios – SauceDemo

Environment: Chromium; target: https://www.saucedemo.com/. Each test runs independently. Test data is public dummy data. All five scenarios are expected to PASS when the application behaves as intended.

| ID | Type | Preconditions | Steps | Expected result |
| --- | --- | --- | --- | --- |
| TC01 | Positive / smoke | Fresh session | Open site; enter `standard_user` / `secret_sauce`; click Login | Inventory URL; Products title; at least one visible product |
| TC02 | Negative | Fresh session | Open site; enter `standard_user` / `wrong_password`; click Login | Error says credentials do not match; login screen remains |
| TC03 | Functional | Logged in as standard user | Add Sauce Labs Backpack; open cart; verify item; remove | Badge becomes 1; backpack appears; after removal cart empty and badge absent |
| TC04 | Business logic | Logged in as standard user | Read prices; select Price (low to high); read again | Displayed prices equal numeric ascending sort of original prices; none lost |
| TC05 | End-to-end | Logged in as standard user | Add backpack; open cart; checkout; enter John, Doe, 10000; continue; finish | Order summary contains backpack; checkout complete URL and thank-you message |

## Failure investigation (not in normal suite)

Use `locked_out_user` / `secret_sauce`. The application correctly shows a lockout message. The demo then deliberately asserts that login should succeed. Expected execution outcome: FAIL on the incorrect URL assertion. Ask students whether the test or application should be fixed. To correct it, remove the URL assertion expecting inventory and instead verify the login screen stays visible.
