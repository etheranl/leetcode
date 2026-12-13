/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} limit
 * @return {number}
 */
var maxProduct = function(nums, k, limit) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) total += nums[i];
  if (k > total || k < -total) return -1;

  const cap = limit + 1;
  const stateCount = (2 * total + 1) * 2;
  const dp = new Array(stateCount).fill(null);
  const active = [];

  const addState = (key, val) => {
    let s = dp[key];
    if (s === null) {
      s = new Set();
      dp[key] = s;
      active.push(key);
    }
    s.add(val);
  };

  for (let idx = 0; idx < nums.length; idx++) {
    const x = nums[idx];
    const pendKey = [];
    const pendVal = [];

    for (let ai = 0; ai < active.length; ai++) {
      const key = active[ai];
      const p = key & 1;
      const sum = (key >> 1) - total;
      const nsum = sum + (p === 0 ? x : -x);
      const nkey = ((nsum + total) << 1) | (p ^ 1);
      const existing = dp[nkey];

      if (x === 0) {
        if (!existing || !existing.has(0)) {
          pendKey.push(nkey);
          pendVal.push(0);
        }
      } else {
        let addedCap = false;
        for (const v of dp[key]) {
          let nv = v * x;
          if (nv > limit) {
            if (addedCap) continue;
            addedCap = true;
            nv = cap;
          }
          if (!existing || !existing.has(nv)) {
            pendKey.push(nkey);
            pendVal.push(nv);
          }
        }
      }
    }

    const singleKey = ((x + total) << 1) | 1;
    addState(singleKey, x > limit ? cap : x);

    for (let i = 0; i < pendKey.length; i++) {
      addState(pendKey[i], pendVal[i]);
    }
  }

  let res = -1;
  for (let p = 0; p < 2; p++) {
    const s = dp[((k + total) << 1) | p];
    if (s) {
      for (const v of s) {
        if (v <= limit && v > res) res = v;
      }
    }
  }
  return res;
};
