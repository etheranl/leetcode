/**
 * @desc see:https://leetcode.com/problems/count-prime-gap-balanced-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var primeSubarray = function(nums, k) {
  const n = nums.length;
  let maxVal = 2;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }

  const isPrime = new Uint8Array(maxVal + 1).fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i <= maxVal; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= maxVal; j += i) isPrime[j] = 0;
    }
  }

  const idxs = new Int32Array(n);
  const maxDq = new Int32Array(n);
  const minDq = new Int32Array(n);
  let iH = 0, iT = 0;
  let maxH = 0, maxT = 0;
  let minH = 0, minT = 0;

  let ans = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    const x = nums[right];
    if (isPrime[x]) {
      idxs[iT++] = right;
      while (maxT > maxH && nums[maxDq[maxT - 1]] <= x) maxT--;
      maxDq[maxT++] = right;
      while (minT > minH && nums[minDq[minT - 1]] >= x) minT--;
      minDq[minT++] = right;
      while (nums[maxDq[maxH]] - nums[minDq[minH]] > k) {
        if (maxDq[maxH] === left) maxH++;
        if (minDq[minH] === left) minH++;
        if (idxs[iH] === left) iH++;
        left++;
      }
    }
    if (iT - iH >= 2) {
      ans += idxs[iT - 2] - left + 1;
    }
  }
  return ans;
};
