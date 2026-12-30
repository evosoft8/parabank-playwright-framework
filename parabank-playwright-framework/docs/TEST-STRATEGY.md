# Test strategy

## Scope (risk based)
Priority goes to access to money and movement of money. Out of scope: visual, performance,
security, accessibility, other browsers, SOAP services and the Admin Page (it changes shared state).

## Coverage

| Area | Scenario | Type | Smoke |
|---|---|---|---|
| Auth | Log in and out | Positive | Yes |
| Auth | Wrong password; empty credentials | Negative | |
| Registration | Sign up | Positive | Yes |
| Registration | Required fields, password mismatch, duplicate user | Negative | |
| Accounts | Overview balance matches API | Consistency | Yes |
| Accounts | Open savings account | Positive | |
| Transfer | Balances update on both accounts | Positive | Yes |
| Transfer | Over-balance and negative amounts | Known defect | |
| Bill pay | Payment debits account | Positive | Yes |
| Bill pay | Account number mismatch | Negative | |
| Loan | Excessive amount; excessive down payment | Negative | |
| Transactions | Find by amount | Positive | |
| API | Default account, total preserved, unknown account | Contract | Partly |

## Known defects
Found by code review: the transfer logic debits without checking the sign or the balance.

1. A transfer larger than the balance succeeds. (Overdraft rules are a product decision;
   confirm the requirement before reporting it.)
2. A negative amount succeeds, moving money in the reverse direction.

Both use `test.fail()`, so they stay visible without breaking the build.

## Not yet covered
Forgot login info, Update Contact Info, approved loans (depends on admin settings), account
activity filters, search by ID and date.

## Exit criteria for a release run
All `@smoke` tests pass, no unexplained failures, and flaky tests (passed on retry) are reviewed.
