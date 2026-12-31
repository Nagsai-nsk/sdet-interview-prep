import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateSchema, checkResponse, collectAllPages } from './api-validation.ts';
import type { Page } from './api-validation.ts';

const userSchema = {
  id: { type: 'number', required: true, min: 1 },
  email: { type: 'string', required: true, pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/ },
  name: { type: 'string', required: true, min: 1, max: 100 },
  age: { type: 'number', min: 0, max: 150 },
  roles: { type: 'array' },
} as const;

test('validateSchema accepts a valid payload', () => {
  const result = validateSchema(
    { id: 7, email: 'a@b.com', name: 'Naga', age: 30, roles: ['admin'] },
    userSchema,
  );
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});

test('validateSchema collects all errors, not just the first', () => {
  const result = validateSchema({ id: 'x', email: 'not-an-email', age: 999 }, userSchema);
  assert.equal(result.valid, false);
  assert.equal(result.errors.length, 4); // id type, email pattern, name missing, age max
  assert.ok(result.errors.some((e) => e.startsWith('name: required')));
});

test('validateSchema rejects non-objects', () => {
  assert.equal(validateSchema(null, userSchema).valid, false);
  assert.equal(validateSchema([1, 2], userSchema).valid, false);
});

test('checkResponse verifies status and content type', () => {
  const ok = checkResponse(
    { status: 201, headers: { 'content-type': 'application/json; charset=utf-8' }, body: {} },
    201,
  );
  assert.equal(ok.valid, true);
  const bad = checkResponse({ status: 500, headers: {}, body: 'err' }, 200);
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.length, 2);
});

test('collectAllPages walks pages and verifies integrity', async () => {
  const pages: Record<number, Page<{ id: number }>> = {
    1: { items: [{ id: 1 }, { id: 2 }], page: 1, totalPages: 2, totalItems: 3 },
    2: { items: [{ id: 3 }], page: 2, totalPages: 2, totalItems: 3 },
  };
  const { items, errors } = await collectAllPages(async (p) => pages[p]);
  assert.deepEqual(items.map((i) => i.id), [1, 2, 3]);
  assert.deepEqual(errors, []);
});

test('collectAllPages flags duplicates and count mismatch', async () => {
  const pages: Record<number, Page<{ id: number }>> = {
    1: { items: [{ id: 1 }, { id: 1 }], page: 1, totalPages: 1, totalItems: 5 },
  };
  const { errors } = await collectAllPages(async (p) => pages[p]);
  assert.equal(errors.length, 2);
});
