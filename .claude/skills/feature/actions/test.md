# Test Action

1. Gate: Status `In Progress` or `In Review`.
2. If no test runner is configured, stop and propose the setup (Vitest by default) as a separate `chore` item. Do not install it implicitly.
3. Identify server actions, data-access functions and utilities added or changed in this item.
4. For each one with testable logic and no existing test, write unit tests next to the established test location:
   - happy path, validation errors, edge cases, auth/ownership failures
   - mock external services (DB, AI, storage) at the boundary
   - no tests that only assert implementation details
5. Run the test suite and fix failures (code or test, whichever is wrong; say which).
6. Report: new tests, covered cases, anything deliberately left untested and why.
