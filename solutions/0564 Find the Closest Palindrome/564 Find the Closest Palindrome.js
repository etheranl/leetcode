/**
 * @desc see:https://leetcode.com/problems/find-the-closest-palindrome/description/
 */

/**
 * @param {string} n
 * @return {string}
 */
var nearestPalindromic = function (n) {
  const len = n.length, num = BigInt(n);
  const candidates = new Set([10n ** BigInt(len) + 1n, 10n ** BigInt(len - 1) - 1n]);
  const prefix = BigInt(n.slice(0, (len + 1) >> 1));
  for (const delta of [-1n, 0n, 1n]) {
    const half = String(prefix + delta);
    candidates.add(BigInt(half + half.split('').reverse().join('').slice(len % 2)));
  }
  candidates.delete(num);
  const distance = (x) => (x > num ? x - num : num - x);
  let best = null;
  for (const candidate of candidates) {
    if (candidate < 0n) continue;
    if (best === null || distance(candidate) < distance(best) || (distance(candidate) === distance(best) && candidate < best)) best = candidate;
  }
  return String(best);
};
