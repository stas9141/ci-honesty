import { test, expect } from '@playwright/test';

// Regression guards for two false positives fixed on this branch. Neither should be
// reported: both tests can fail, and the reporter below is not a test at all.

// A for-of over a non-empty array literal always runs, so these assertions execute and
// the test can fail. It must not be called cannot-fail.
test('asserts inside a loop over a literal list', () => {
  for (const name of ['alpha', 'beta', 'gamma']) {
    expect(name.length).toBeGreaterThan(0);
  }
});
