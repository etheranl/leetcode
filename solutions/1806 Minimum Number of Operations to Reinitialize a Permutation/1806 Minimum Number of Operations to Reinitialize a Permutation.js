/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var reinitializePermutation = function(n) {
  let currentIndex = 1;
  let result = 0;

  do {
    if (currentIndex % 2 === 0) {
      currentIndex = currentIndex / 2;
    } else {
      currentIndex = n / 2 + (currentIndex - 1) / 2;
    }
    result++;
  } while (currentIndex !== 1);

  return result;
};
