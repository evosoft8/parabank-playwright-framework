# Architecture

```
spec  ->  fixtures  ->  page objects  ->  browser
                    \->  API client    ->  REST services
```

## Design decisions

**Every test creates its own customer.** Balances change during tests and the public database is
shared and periodically reset, so seeded accounts are unreliable. This makes tests independent
and safe to run in parallel.

**Set up through HTTP, test through the UI.** The `session` fixture registers with `page.request`,
which shares cookies with `page`, so the test starts logged in. Login has its own tests, using
`registeredUser`, which is created in a separate context and leaves the browser logged out.

**Verify effects, not only messages.** Money movements are checked against the REST API.
Assertions compare balance differences, because starting balances are configurable.

**Locator order of preference:** role and accessible name, then stable `id` or `name`.
ParaBank has no `<label>` elements, so `getByLabel` does not work. The Bill Pay phone field has a
random `id` and `class` on each load, so it must be located by `name`.

**Wait for state, never for time.** Account dropdowns load by AJAX. Page objects wait for their
options before acting. There are no `waitForTimeout` calls.

**Assertions live in specs.** Page objects expose locators and actions. The exception is a
synchronization check that an action needs in order to be safe.

## Adding a test

1. Create `src/pages/<name>.page.ts` extending `BasePage` and set `path` (no leading slash).
2. Register it as a fixture in `src/fixtures/test.ts`.
3. Write the spec, importing `test` and `expect` from the fixtures file.
4. Request `session` if the test needs a logged-in customer.
