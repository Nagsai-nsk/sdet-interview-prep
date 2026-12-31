import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  twoSum,
  dedupe,
  maxSubarraySum,
  rotateRight,
  missingNumber,
  flattenDeep,
  secondLargest,
} from './arrays.ts';

test('twoSum finds pair or returns null', () => {
  assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
  assert.equal(twoSum([1, 2, 3], 99), null);
});

test('dedupe preserves order', () => {
  assert.deepEqual(dedupe([1, 2, 2, 3, 1]), [1, 2, 3]);
  assert.deepEqual(dedupe(['a', 'b', 'a']), ['a', 'b']);
  assert.deepEqual(dedupe([]), []);
});

test('maxSubarraySum handles mixed, all-negative, empty', () => {
  assert.equal(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  assert.equal(maxSubarraySum([-3, -1, -2]), -1);
  assert.equal(maxSubarraySum([]), 0);
});

test('rotateRight handles k > length and empty', () => {
  assert.deepEqual(rotateRight([1, 2, 3, 4], 1), [4, 1, 2, 3]);
  assert.deepEqual(rotateRight([1, 2, 3], 4), [3, 1, 2]);
  assert.deepEqual(rotateRight([], 3), []);
});

test('missingNumber finds the gap', () => {
  assert.equal(missingNumber([3, 0, 1]), 2);
  assert.equal(missingNumber([0, 1]), 2);
  assert.equal(missingNumber([0]), 1);
});

test('flattenDeep flattens nested arrays', () => {
  assert.deepEqual(flattenDeep([1, [2, [3, [4]]], 5]), [1, 2, 3, 4, 5]);
  assert.deepEqual(flattenDeep([]), []);
});

test('secondLargest ignores duplicates of the max', () => {
  assert.equal(secondLargest([10, 5, 10, 8]), 8);
  assert.equal(secondLargest([7, 7]), null);
  assert.equal(secondLargest([1]), null);
});
