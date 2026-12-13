/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minDifference = function(nums) {
  const n = nums.length;
  let maxDiff = 0;
  let minVal = Infinity;
  let maxVal = -Infinity;

  for (let i = 0; i < n; i++) {
    if (nums[i] !== -1) {
      if (i + 1 < n && nums[i + 1] !== -1) {
        const d = Math.abs(nums[i] - nums[i + 1]);
        if (d > maxDiff) maxDiff = d;
      }
      continue;
    }
    if (i - 1 >= 0 && nums[i - 1] !== -1) {
      if (nums[i - 1] < minVal) minVal = nums[i - 1];
      if (nums[i - 1] > maxVal) maxVal = nums[i - 1];
    }
    if (i + 1 < n && nums[i + 1] !== -1) {
      if (nums[i + 1] < minVal) minVal = nums[i + 1];
      if (nums[i + 1] > maxVal) maxVal = nums[i + 1];
    }
  }

  if (minVal > maxVal) return maxDiff;

  function check(d) {
    const x = minVal + d;
    const y = maxVal - d;
    if (x >= y) return true;

    let prev = -1;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (nums[i] === -1) {
        cnt++;
        continue;
      }
      const cur = nums[i];
      if (cnt > 0) {
        if (prev === -1) {
          if (Math.min(Math.abs(cur - x), Math.abs(cur - y)) > d) return false;
        } else {
          const singleBest = Math.min(
            Math.max(Math.abs(prev - x), Math.abs(cur - x)),
            Math.max(Math.abs(prev - y), Math.abs(cur - y))
          );
          if (singleBest > d) {
            if (cnt === 1 || y - x > d) return false;
            if (Math.min(Math.abs(prev - x), Math.abs(prev - y)) > d) return false;
            if (Math.min(Math.abs(cur - x), Math.abs(cur - y)) > d) return false;
          }
        }
        cnt = 0;
      }
      prev = cur;
    }
    if (cnt > 0 && prev !== -1) {
      if (Math.min(Math.abs(prev - x), Math.abs(prev - y)) > d) return false;
    }
    return true;
  }

  let lo = maxDiff;
  let hi = Math.max(maxDiff, Math.ceil((maxVal - minVal) / 2));
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (check(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
};
