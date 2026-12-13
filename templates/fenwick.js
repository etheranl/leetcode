'use strict';

/**
 * Fenwick Tree (Binary Indexed Tree) — 1-indexed [1..n].
 * O(log n) point add, prefix sum, range sum, and binary-lifted lowerBound (kth).
 */
class FenwickTree {
  constructor(n) {
    this.n = n;
    this.bit = new Float64Array(n + 1);
  }

  add(i, delta) {
    const bit = this.bit, n = this.n;
    for (; i <= n; i += i & -i) bit[i] += delta;
  }

  prefixSum(i) {
    let sum = 0;
    const bit = this.bit;
    for (; i > 0; i -= i & -i) sum += bit[i];
    return sum;
  }

  rangeSum(l, r) {
    return l > r ? 0 : this.prefixSum(r) - this.prefixSum(l - 1);
  }

  /** Smallest 1-based index `idx` with prefixSum(idx) >= target (requires non-negative values). */
  lowerBound(target) {
    let idx = 0, step = 1;
    while ((step << 1) <= this.n) step <<= 1;
    for (; step > 0; step >>= 1) {
      const next = idx + step;
      if (next <= this.n && this.bit[next] < target) {
        target -= this.bit[next];
        idx = next;
      }
    }
    return idx + 1;
  }
}

module.exports = { FenwickTree };
