/**
 * @desc see:https://leetcode.com/problems/lexicographically-maximum-mex-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var maximumMEX = function(nums) {
  const n = nums.length;
  let ver = 0;
  const lookup = new Int32Array(n).fill(-1);
  const suffix = new Int32Array(n);

  let mex = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (nums[i] < n) lookup[nums[i]] = ver;
    while (mex < n && lookup[mex] === ver) mex++;
    suffix[i] = mex;
  }

  const result = [];
  ver++;
  mex = 0;
  let j = 0;
  for (let i = 0; i < n; i++) {
    if (suffix[j] === 0) break;
    if (nums[i] < n) lookup[nums[i]] = ver;
    while (mex < n && lookup[mex] === ver) mex++;
    if (mex === suffix[j]) {
      result.push(mex);
      ver++;
      mex = 0;
      j = i + 1;
    }
  }
  while (j < n) {
    result.push(0);
    j++;
  }
  return result;
};
