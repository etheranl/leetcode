/**
 * @desc see:https://leetcode.com/problems/k-concatenation-maximum-sum/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var kConcatenationMaxSum = function(arr, k) {
  const MOD = 1e9 + 7;
  const arraySum = arr.reduce((sum, num) => sum + num, 0);
  const maxSingle = helper(arr);

  if (k === 1) return maxSingle;

  const doubleArray = [...arr, ...arr];
  const maxDouble = helper(doubleArray);

  if (arraySum > 0) {
    return Number((BigInt(maxDouble) + BigInt(arraySum) * BigInt(k - 2)) % BigInt(MOD));
  }

  return maxDouble;
};

function helper(arr) {
  let maxSoFar = 0;
  let maxEndingHere = 0;

  for (const num of arr) {
    maxEndingHere = Math.max(0, maxEndingHere + num);
    maxSoFar = Math.max(maxSoFar, maxEndingHere);
  }

  return maxSoFar;
}
