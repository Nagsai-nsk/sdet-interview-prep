import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  reverseString,
  isPalindrome,
  isAnagram,
  firstNonRepeatingChar,
  compress,
  countOccurrences,
} from './strings.ts';

test('reverseString reverses and handles unicode/empty', () => {
  assert.equal(reverseString('sdet'), 'teds');
  assert.equal(reverseString(''), '');
  assert.equal(reverseString('a🙂b'), 'b🙂a');
});

test('isPalindrome ignores case and punctuation', () => {
  assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
  assert.equal(isPalindrome('race a car'), false);
  assert.equal(isPalindrome(''), true);
});

test('isAnagram handles case, spaces, and mismatches', () => {
  assert.equal(isAnagram('Listen', 'Silent'), true);
  assert.equal(isAnagram('dormitory', 'dirty room'), true);
  assert.equal(isAnagram('hello', 'world'), false);
  assert.equal(isAnagram('ab', 'aab'), false);
});

test('firstNonRepeatingChar finds first unique or null', () => {
  assert.equal(firstNonRepeatingChar('aabbcdd'), 'c');
  assert.equal(firstNonRepeatingChar('aabb'), null);
  assert.equal(firstNonRepeatingChar(''), null);
});

test('compress run-length encodes, keeps original if not shorter', () => {
  assert.equal(compress('aabcccccaaa'), 'a2b1c5a3');
  assert.equal(compress('abc'), 'abc');
  assert.equal(compress(''), '');
});

test('countOccurrences counts overlapping matches', () => {
  assert.equal(countOccurrences('aaaa', 'aa'), 3);
  assert.equal(countOccurrences('hello world', 'o'), 2);
  assert.equal(countOccurrences('abc', ''), 0);
  assert.equal(countOccurrences('abc', 'd'), 0);
});
