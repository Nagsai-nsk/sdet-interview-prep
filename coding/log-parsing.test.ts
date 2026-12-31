import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseLogs,
  countByLevel,
  topErrorServices,
  errorSignature,
  groupErrors,
} from './log-parsing.ts';

const SAMPLE = [
  '2026-12-31T10:00:00Z INFO api-service request received',
  '2026-12-31T10:00:01Z ERROR api-service db timeout after 3000 ms',
  '2026-12-31T10:00:02Z ERROR api-service db timeout after 5000 ms',
  '2026-12-31T10:00:03Z WARN auth-service token expiring soon',
  '2026-12-31T10:00:04Z FATAL auth-service cannot reach identity provider',
  'this line is malformed',
  '',
].join('\n');

test('parseLogs parses entries and counts malformed lines', () => {
  const { entries, malformed } = parseLogs(SAMPLE);
  assert.equal(entries.length, 5);
  assert.equal(malformed, 1);
  assert.equal(entries[0].service, 'api-service');
  assert.equal(entries[0].level, 'INFO');
});

test('countByLevel tallies each level', () => {
  const { entries } = parseLogs(SAMPLE);
  assert.deepEqual(countByLevel(entries), {
    DEBUG: 0,
    INFO: 1,
    WARN: 1,
    ERROR: 2,
    FATAL: 1,
  });
});

test('topErrorServices ranks by ERROR+FATAL count', () => {
  const { entries } = parseLogs(SAMPLE);
  assert.deepEqual(topErrorServices(entries, 2), [
    { service: 'api-service', errors: 2 },
    { service: 'auth-service', errors: 1 },
  ]);
});

test('errorSignature masks numbers and uuids', () => {
  assert.equal(
    errorSignature('db timeout after 3000 ms'),
    'db timeout after <n> ms',
  );
  assert.equal(
    errorSignature('user 550e8400-e29b-41d4-a716-446655440000 not found'),
    'user <uuid> not found',
  );
});

test('groupErrors clusters equivalent failures', () => {
  const { entries } = parseLogs(SAMPLE);
  const groups = groupErrors(entries);
  assert.equal(groups[0].signature, 'db timeout after <n> ms');
  assert.equal(groups[0].count, 2);
});
