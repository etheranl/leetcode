/**
 * @desc see:https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var largestPalindrome = function(n, k) {
  if (k === 1 || k === 3 || k === 9) {
    return '9'.repeat(n);
  }
  if (k === 2 || k === 4 || k === 8) {
    const m = k === 8 ? 6 : k;
    if (n <= m) return '8'.repeat(n);
    const l = m >> 1;
    return '8'.repeat(l) + '9'.repeat(n - m) + '8'.repeat(l);
  }
  if (k === 5) {
    if (n <= 2) return '5'.repeat(n);
    return '5' + '9'.repeat(n - 2) + '5';
  }
  if (k === 6) {
    if (n <= 2) return '6'.repeat(n);
    if (n & 1) {
      const l = (n >> 1) - 1;
      return '8' + '9'.repeat(l) + '8' + '9'.repeat(l) + '8';
    }
    const l = (n >> 1) - 2;
    return '8' + '9'.repeat(l) + '77' + '9'.repeat(l) + '8';
  }

  function powMod(a, b, mod) {
    let res = 1;
    a %= mod;
    while (b > 0) {
      if (b & 1) res = (res * a) % mod;
      a = (a * a) % mod;
      b >>= 1;
    }
    return res;
  }

  function buildMod7(len) {
    if (len === 0) return '';
    const p = 7;
    const arr = new Array(len).fill('9');
    let curr = 0;
    for (let j = 0; j < len; j++) {
      curr = (curr * 10 + 9) % p;
    }
    const isEven = (len & 1) === 0;
    const invCoeff = powMod(isEven ? 11 : 1, p - 2, p);
    const invPow = powMod(powMod(10, (len >> 1) - (isEven ? 1 : 0), p), p - 2, p);
    let digit = 9 - ((curr * invCoeff * invPow) % p);
    if (digit <= 2) digit += p;
    const ch = String(digit);
    arr[len >> 1] = ch;
    arr[(len >> 1) - (isEven ? 1 : 0)] = ch;
    return arr.join('');
  }

  const l = Math.floor(n / 12);
  const r = n % 12;
  const side = '9'.repeat(l * 6);
  return side + buildMod7(r) + side;
};
