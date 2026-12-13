/**
 * @desc see:https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/description/
 */

/**
 * @param {string} s
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var fixedRatio = function(s, num1, num2) {
  const n = s.length;
  const map = new Map();
  map.set(0, 1);

  let zeros = 0;
  let ones = 0;
  let result = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === '0') {
      zeros++;
    } else {
      ones++;
    }

    const difference = ones * num1 - zeros * num2;

    if (map.has(difference)) {
      result += map.get(difference);
    }

    map.set(difference, (map.get(difference) || 0) + 1);
  }

  return result;
};
