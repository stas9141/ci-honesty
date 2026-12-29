import { test, expect } from '@playwright/test';

// A test that opts out with a runtime `test.skip(cond)` when its collection is empty does
// not report a false green: the empty case is skipped, the non-empty case can fail. It is
// conditional-skip (debt for a human), not guarded-assertion (cannot-fail).
declare function tenants(): string[];
declare function isBlocked(id: string): boolean;

test('refuses every matching tenant, or skips when there are none', () => {
  const matching = tenants();
  test.skip(matching.length === 0, 'nothing in the catalog to judge');
  for (const id of matching) {
    expect(isBlocked(id)).toBe(true);
  }
});
