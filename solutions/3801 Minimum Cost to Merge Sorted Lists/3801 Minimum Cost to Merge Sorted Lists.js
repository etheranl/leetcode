/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/description/
 */

/**
 * @param {number[][]} lists
 * @return {number}
 */
var minMergeCost = function(lists) {
  const n = lists.length;
  const all = [];
  for (const list of lists) {
    for (const x of list) all.push(x);
  }
  all.sort((a, b) => a - b);
  const vals = [];
  for (let i = 0; i < all.length; i++) {
    if (i === 0 || all[i] !== all[i - 1]) vals.push(all[i]);
  }

  const upperBound = (arr, x) => {
    let l = 0, r = arr.length;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (arr[mid] <= x) {
        l = mid + 1;
      } else {
        r = mid;
      }
    }
    return l;
  };

  const full = 1 << n;
  const cnt = new Int32Array(full);
  const med = new Int32Array(full);
  for (let mask = 1; mask < full; mask++) {
    const lsb = mask & -mask;
    const bit = 31 - Math.clz32(lsb);
    cnt[mask] = cnt[mask ^ lsb] + lists[bit].length;
    const need = (cnt[mask] + 1) >> 1;
    let l = 0, r = vals.length - 1;
    while (l < r) {
      const mid = (l + r) >> 1;
      const target = vals[mid];
      let le = 0;
      for (let b = mask; b > 0; b &= b - 1) {
        const id = 31 - Math.clz32(b & -b);
        le += upperBound(lists[id], target);
        if (le >= need) break;
      }
      if (le >= need) {
        r = mid;
      } else {
        l = mid + 1;
      }
    }
    med[mask] = vals[l];
  }

  const f = new Float64Array(full).fill(Infinity);
  for (let mask = 1; mask < full; mask++) {
    if ((mask & (mask - 1)) === 0) {
      f[mask] = 0;
      continue;
    }
    let best = Infinity;
    for (let sub = (mask - 1) & mask; sub > 0; sub = (sub - 1) & mask) {
      const other = mask ^ sub;
      if (sub < other) {
        const cand = f[sub] + f[other] + Math.abs(med[sub] - med[other]);
        if (cand < best) best = cand;
      }
    }
    f[mask] = best + cnt[mask];
  }
  return f[full - 1];
};
