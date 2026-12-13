/**
 * @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/
 */

var countValidSubarrays = function(nums, x) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  const total = prefix[n];
  let result = 0;
  const cnt = new Int32Array(10);
  for (let base = 1; x * base <= total; base *= 10) {
    cnt.fill(0);
    const lowDiff = x * base;
    const highDiff = (x + 1) * base;
    let left = 0, right = 0;
    for (let i = 0; i < n; i++) {
      const pi = prefix[i + 1];
      const upper = pi - lowDiff;
      while (prefix[right] <= upper) {
        cnt[prefix[right] % 10]++;
        right++;
      }
      const lower = pi - highDiff;
      while (prefix[left] <= lower) {
        cnt[prefix[left] % 10]--;
        left++;
      }
      result += cnt[(pi % 10 - x + 10) % 10];
    }
  }
  return result;
};
