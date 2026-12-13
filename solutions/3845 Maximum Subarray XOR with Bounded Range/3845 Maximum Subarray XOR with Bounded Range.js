/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxXor = function(nums, k) {
  const n = nums.length;
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] ^ nums[i];
  }
  const cnt = new Int32Array(1 << 16);
  const update = (val, delta) => {
    let u = 1;
    for (let bit = 14; bit >= 0; bit--) {
      u = (u << 1) | ((val >> bit) & 1);
      cnt[u] += delta;
    }
  };
  const query = (val) => {
    let u = 1, res = 0;
    for (let bit = 14; bit >= 0; bit--) {
      const b = (val >> bit) & 1;
      const opp = (u << 1) | (b ^ 1);
      if (cnt[opp] > 0) {
        res |= 1 << bit;
        u = opp;
      } else {
        u = (u << 1) | b;
      }
    }
    return res;
  };

  const maxQ = new Int32Array(n);
  const minQ = new Int32Array(n);
  let maxH = 0, maxT = 0;
  let minH = 0, minT = 0;
  let left = 0, ans = 0;
  update(0, 1);

  for (let right = 0; right < n; right++) {
    const x = nums[right];
    while (maxT > maxH && nums[maxQ[maxT - 1]] <= x) maxT--;
    while (minT > minH && nums[minQ[minT - 1]] >= x) minT--;
    maxQ[maxT++] = right;
    minQ[minT++] = right;
    while (nums[maxQ[maxH]] - nums[minQ[minH]] > k) {
      if (maxQ[maxH] === left) maxH++;
      if (minQ[minH] === left) minH++;
      update(prefix[left], -1);
      left++;
    }
    const cand = query(prefix[right + 1]);
    if (cand > ans) ans = cand;
    update(prefix[right + 1], 1);
  }
  return ans;
};
