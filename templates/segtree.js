'use strict';

/**
 * Iterative Segment Tree for associative operations (sum / min / max / gcd).
 * 0-indexed array [0..n-1], queries on inclusive range [l, r].
 */
class SegmentTree {
  constructor(arr, merge = (a, b) => a + b, identity = 0) {
    this.n = arr.length;
    this.merge = merge;
    this.identity = identity;
    this.tree = new Array(2 * this.n).fill(identity);
    for (let i = 0; i < this.n; i++) this.tree[this.n + i] = arr[i];
    for (let i = this.n - 1; i > 0; i--) {
      this.tree[i] = merge(this.tree[i << 1], this.tree[(i << 1) | 1]);
    }
  }

  update(i, val) {
    let p = i + this.n;
    this.tree[p] = val;
    for (p >>= 1; p > 0; p >>= 1) {
      this.tree[p] = this.merge(this.tree[p << 1], this.tree[(p << 1) | 1]);
    }
  }

  query(l, r) {
    let resL = this.identity, resR = this.identity;
    for (l += this.n, r += this.n; l <= r; l >>= 1, r >>= 1) {
      if (l & 1) resL = this.merge(resL, this.tree[l++]);
      if (!(r & 1)) resR = this.merge(this.tree[r--], resR);
    }
    return this.merge(resL, resR);
  }
}

/**
 * Lazy-Propagation Segment Tree for range-add & range-sum on [0..n-1].
 */
class LazySegmentTree {
  constructor(n) {
    this.n = n;
    this.sum = new Float64Array(4 * n);
    this.lazy = new Float64Array(4 * n);
  }

  _apply(node, len, val) {
    this.sum[node] += val * len;
    this.lazy[node] += val;
  }

  _push(node, l, r) {
    const lz = this.lazy[node];
    if (lz === 0) return;
    const mid = (l + r) >> 1;
    this._apply(node << 1, mid - l + 1, lz);
    this._apply((node << 1) | 1, r - mid, lz);
    this.lazy[node] = 0;
  }

  rangeAdd(ql, qr, val, node = 1, l = 0, r = this.n - 1) {
    if (ql > r || qr < l) return;
    if (ql <= l && r <= qr) {
      this._apply(node, r - l + 1, val);
      return;
    }
    this._push(node, l, r);
    const mid = (l + r) >> 1;
    this.rangeAdd(ql, qr, val, node << 1, l, mid);
    this.rangeAdd(ql, qr, val, (node << 1) | 1, mid + 1, r);
    this.sum[node] = this.sum[node << 1] + this.sum[(node << 1) | 1];
  }

  rangeQuery(ql, qr, node = 1, l = 0, r = this.n - 1) {
    if (ql > r || qr < l) return 0;
    if (ql <= l && r <= qr) return this.sum[node];
    this._push(node, l, r);
    const mid = (l + r) >> 1;
    return this.rangeQuery(ql, qr, node << 1, l, mid) +
      this.rangeQuery(ql, qr, (node << 1) | 1, mid + 1, r);
  }
}

module.exports = { SegmentTree, LazySegmentTree };
