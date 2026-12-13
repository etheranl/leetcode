/**
 * @desc see:https://leetcode.com/problems/additive-number/description/
 */

/**
 * @param {string} num
 * @return {boolean}
 */
var isAdditiveNumber = function (num) {
  const n = num.length;
  const valid = (a, b, start) => {
    while (start < n) {
      const sum = (a + b).toString();
      if (!num.startsWith(sum, start)) return false;
      start += sum.length;
      [a, b] = [b, a + b];
    }
    return true;
  };
  for (let i = 1; i <= n >> 1; i++) {
    if (num[0] === '0' && i > 1) break;
    for (let j = i + 1; n - j >= Math.max(i, j - i); j++) {
      if (num[i] === '0' && j - i > 1) break;
      if (valid(BigInt(num.slice(0, i)), BigInt(num.slice(i, j)), j)) return true;
    }
  }
  return false;
};
