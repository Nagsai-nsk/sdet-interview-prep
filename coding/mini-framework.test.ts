import { test } from 'node:test';
import assert from 'node:assert/strict';
import { expect, deepEqual, MiniRunner, AssertionError } from './mini-framework.ts';

test('deepEqual compares nested structures', () => {
  assert.equal(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }), true);
  assert.equal(deepEqual({ a: 1 }, { a: 1, b: 2 }), false);
  assert.equal(deepEqual([1, 2], { 0: 1, 1: 2 }), false);
  assert.equal(deepEqual(null, null), true);
});

test('expect matchers pass and fail with clear messages', () => {
  expect(2 + 2).toBe(4);
  expect({ a: 1 }).toEqual({ a: 1 });
  expect('playwright').toContain('wright');
  expect([1, 2, 3]).toContain(2);
  expect(1).toBeTruthy();
  expect(0).toBeFalsy();
  assert.throws(() => expect(1).toBe(2), AssertionError);
  assert.throws(() => expect('abc').toContain('z'), /to contain/);
});

test('toThrow checks message content', () => {
  expect(() => {
    throw new Error('element not found');
  }).toThrow('not found');
  assert.throws(() => expect(() => {}).toThrow(), /did not/);
});

test('runner isolates failures and summarises', async () => {
  const runner = new MiniRunner();
  runner.test('passes', () => expect(1).toBe(1));
  runner.test('fails', () => expect(1).toBe(2));
  runner.test('async passes', async () => {
    await new Promise((r) => setTimeout(r, 1));
  });
  const summary = await runner.run();
  assert.equal(summary.total, 3);
  assert.equal(summary.passed, 2);
  assert.equal(summary.failed, 1);
  assert.match(summary.results[1].error ?? '', /expected 1 to be 2/);
});
