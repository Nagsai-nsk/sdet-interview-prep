// String problems commonly asked in SDET interviews.
// Each solution states its complexity; practise saying it out loud.

/** Reverse a string, correctly handling Unicode code points. O(n). */
export function reverseString(s: string): string {
  return [...s].reverse().join('');
}

/** Palindrome check ignoring case and non-alphanumeric characters. O(n). */
export function isPalindrome(s: string): boolean {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let i = 0;
  let j = clean.length - 1;
  while (i < j) {
    if (clean[i] !== clean[j]) return false;
    i++;
    j--;
  }
  return true;
}

/** Anagram check via character frequency map. O(n). */
export function isAnagram(a: string, b: string): boolean {
  const norm = (s: string) => s.toLowerCase().replace(/\s/g, '');
  const [x, y] = [norm(a), norm(b)];
  if (x.length !== y.length) return false;
  const counts = new Map<string, number>();
  for (const ch of x) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of y) {
    const c = counts.get(ch);
    if (!c) return false;
    counts.set(ch, c - 1);
  }
  return true;
}

/** First character that appears exactly once, or null. O(n). */
export function firstNonRepeatingChar(s: string): string | null {
  const counts = new Map<string, number>();
  for (const ch of s) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of s) if (counts.get(ch) === 1) return ch;
  return null;
}

/**
 * Run-length compression: "aabcccccaaa" -> "a2b1c5a3".
 * Returns the original if compression is not shorter. O(n).
 */
export function compress(s: string): string {
  if (s.length === 0) return s;
  let out = '';
  let run = 1;
  for (let i = 1; i <= s.length; i++) {
    if (s[i] === s[i - 1]) {
      run++;
    } else {
      out += s[i - 1] + run;
      run = 1;
    }
  }
  return out.length < s.length ? out : s;
}

/** Count occurrences of a substring, including overlapping matches. O(n·m) worst case. */
export function countOccurrences(haystack: string, needle: string): number {
  if (needle.length === 0) return 0;
  let count = 0;
  let idx = haystack.indexOf(needle);
  while (idx !== -1) {
    count++;
    idx = haystack.indexOf(needle, idx + 1); // +1 allows overlaps
  }
  return count;
}
