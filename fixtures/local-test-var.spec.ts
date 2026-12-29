import { expect } from '@playwright/test';

// A local parameter named `test` that calls an array method with a callback is a method
// call, not a test definition. The scanner must not invent an assertion-free test from it.
type TestCase = { annotations: Array<{ type: string; description?: string }> };

export function skipReason(test: TestCase): string {
  const annotated = test.annotations.find((a) => a.type === 'skip' || a.type === 'fixme');
  return annotated?.description ?? 'no reason given';
}

// A real, assertion-bearing test so the file is unmistakably a spec that the scanner reads.
test('the reporter helper returns the annotation reason', () => {
  const reason = skipReason({ annotations: [{ type: 'skip', description: 'flaky' }] });
  expect(reason).toBe('flaky');
});
