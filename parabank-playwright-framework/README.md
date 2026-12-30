# ParaBank Playwright + TypeScript Framework

End-to-end UI and API tests for [ParaBank](https://parabank.parasoft.com/parabank/index.htm), Parasoft's demo banking app.

## Quick start

Requires Node.js 20.12 or newer.

```bash
npm ci
npx playwright install --with-deps chromium
npm test
npm run report
```

| Command | Runs |
|---|---|
| `npm test` | Everything (API and Chromium) |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npm run test:api` / `npm run test:ui` | One layer |
| `npm run test:headed` / `npm run test:debug` | Watch or step through |
| `npm run typecheck` | TypeScript check (Playwright does not type-check on its own) |

To target another instance, copy `.env.example` to `.env` and set `BASE_URL`.

## Layout

```
src/config      environment settings
src/data        unique test data, money formatting
src/api         REST client for setup and verification
src/components  shared UI parts (side menu)
src/pages       page objects
src/fixtures    dependency injection for tests
tests/ui        browser tests
tests/api       REST tests
docs            architecture and test strategy
```

## Validation status

Selectors, messages and business rules were taken from the
[ParaBank source](https://github.com/parasoft/parabank). The 20 tests passed against a local
stand-in that served the real page templates with a simplified backend. **They have not been
run against the live site**, whose deployed version or settings may differ. Treat your first
run as the real validation.

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| Registration fails | Public instance is down or being reset. Open the site manually. |
| REST calls fail but pages load | The instance's admin settings or API differ. Check `BASE_URL` and the trace. |
| Balances or loan results are unexpected | Another user changed the shared Admin Page settings. Run ParaBank locally. |
| A `@known-defect` test reports "expected to fail" | The defect appears fixed. Remove its `test.fail()`. |

Debug any failure with `npx playwright show-trace test-results/<folder>/trace.zip`.

**Be considerate:** the public site is shared. Do not load test it or use real personal data.
