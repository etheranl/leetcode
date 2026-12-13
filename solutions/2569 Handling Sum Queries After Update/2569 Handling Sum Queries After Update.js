/**
 * @desc see:https://leetcode.com/problems/handling-sum-queries-after-update/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var handleQuery = function(nums1, nums2, queries) {
  const n = nums1.length;
  const cnt = new Int32Array(n * 4);
  const lazy = new Uint8Array(n * 4);

  const build = (u, l, r) => {
    if (l === r) {
      cnt[u] = nums1[l];
      return;
    }
    const mid = (l + r) >> 1;
    build(u << 1, l, mid);
    build((u << 1) | 1, mid + 1, r);
    cnt[u] = cnt[u << 1] + cnt[(u << 1) | 1];
  };

  const apply = (u, l, r) => {
    cnt[u] = r - l + 1 - cnt[u];
    lazy[u] ^= 1;
  };

  const modify = (u, l, r, ql, qr) => {
    if (ql <= l && r <= qr) {
      apply(u, l, r);
      return;
    }
    const mid = (l + r) >> 1;
    if (lazy[u]) {
      apply(u << 1, l, mid);
      apply((u << 1) | 1, mid + 1, r);
      lazy[u] = 0;
    }
    if (ql <= mid) modify(u << 1, l, mid, ql, qr);
    if (qr > mid) modify((u << 1) | 1, mid + 1, r, ql, qr);
    cnt[u] = cnt[u << 1] + cnt[(u << 1) | 1];
  };

  build(1, 0, n - 1);
  let sum = 0;
  for (const x of nums2) sum += x;

  const ans = [];
  for (const [op, a, b] of queries) {
    if (op === 1) {
      modify(1, 0, n - 1, a, b);
    } else if (op === 2) {
      sum += a * cnt[1];
    } else {
      ans.push(sum);
    }
  }
  return ans;
};
