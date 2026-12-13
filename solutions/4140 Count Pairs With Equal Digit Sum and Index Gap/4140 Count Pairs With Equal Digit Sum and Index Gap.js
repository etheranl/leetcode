/**
 * @desc see:https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/
 */

/**
 * @param {number[]} nums
 * @param {number} d
 * @return {number}
 */
var countPairs = function(nums, d) {
  const n = nums.length;
  const ds = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    let x = nums[i], sum = 0;
    while (x > 0) {
      sum += x % 10;
      x = Math.floor(x / 10);
    }
    ds[i] = sum;
  }

  const cnt = new Int32Array(82);
  let ans = 0;
  for (let j = d; j < n; j++) {
    cnt[ds[j - d]]++;
    ans += cnt[ds[j]];
  }
  return ans;
};
