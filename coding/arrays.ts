// Array problems commonly asked in SDET interviews.

/** Indices of two numbers summing to target, or null. O(n) via complement map. */
export function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    const j = seen.get(complement);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);
  }
  return null;
}

/** Remove duplicates preserving first-occurrence order. O(n). */
export function dedupe<T>(items: T[]): T[] {
  return [...new Set(items)];
}

/** Maximum subarray sum (Kadane's algorithm). O(n). Empty array -> 0. */
export function maxSubarraySum(nums: number[]): number {
  if (nums.length === 0) return 0;
  let best = nums[0];
  let current = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

/** Rotate right by k positions (k may exceed length). O(n). Returns a new array. */
export function rotateRight<T>(items: T[], k: number): T[] {
  if (items.length === 0) return [];
  const shift = ((k % items.length) + items.length) % items.length;
  return [...items.slice(-shift), ...items.slice(0, items.length - shift)];
}

/**
 * Missing number in [0..n] where the array holds n distinct values from that range.
 * Sum formula, O(n). (XOR variant avoids overflow concerns in fixed-width languages.)
 */
export function missingNumber(nums: number[]): number {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  return expected - nums.reduce((a, b) => a + b, 0);
}

/** Flatten arbitrarily nested arrays. O(total elements). */
export function flattenDeep<T>(items: unknown[]): T[] {
  const out: T[] = [];
  for (const item of items) {
    if (Array.isArray(item)) out.push(...flattenDeep<T>(item));
    else out.push(item as T);
  }
  return out;
}

/** Second largest distinct value, or null if fewer than two distinct values. O(n). */
export function secondLargest(nums: number[]): number | null {
  let largest = -Infinity;
  let second = -Infinity;
  for (const n of nums) {
    if (n > largest) {
      second = largest;
      largest = n;
    } else if (n < largest && n > second) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}
