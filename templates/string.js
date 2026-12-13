'use strict';

/** KMP prefix function & all match starting indices in O(n + m). */
function prefixFunction(s) {
  const n = s.length, pi = new Int32Array(n);
  for (let i = 1, j = 0; i < n; i++) {
    while (j > 0 && s[i] !== s[j]) j = pi[j - 1];
    if (s[i] === s[j]) j++;
    pi[i] = j;
  }
  return pi;
}

function kmpSearch(text, pattern) {
  if (!pattern.length) return [0];
  const pi = prefixFunction(pattern), res = [];
  for (let i = 0, j = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = pi[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      res.push(i - pattern.length + 1);
      j = pi[j - 1];
    }
  }
  return res;
}

/** Z-function: z[i] = LCP(s, s[i..]) in O(n). */
function zFunction(s) {
  const n = s.length, z = new Int32Array(n);
  for (let i = 1, l = 0, r = 0; i < n; i++) {
    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }
  return z;
}

/**
 * BigInt Rolling Hash (modulo 2^61 - 1 Mersenne prime) — virtually zero collisions.
 */
class RollingHash {
  constructor(s, base = 911382323n) {
    this.MOD = (1n << 61n) - 1n;
    const n = s.length;
    this.pow = new BigUint64Array(n + 1);
    this.h = new BigUint64Array(n + 1);
    this.pow[0] = 1n;
    for (let i = 0; i < n; i++) {
      this.pow[i + 1] = (this.pow[i] * base) % this.MOD;
      this.h[i + 1] = (this.h[i] * base + BigInt(s.charCodeAt(i))) % this.MOD;
    }
  }

  /** Hash of half-open substring s[l..r). */
  get(l, r) {
    const diff = this.h[r] - ((this.h[l] * this.pow[r - l]) % this.MOD);
    return diff < 0n ? diff + this.MOD : diff;
  }
}

module.exports = { prefixFunction, kmpSearch, zFunction, RollingHash };
