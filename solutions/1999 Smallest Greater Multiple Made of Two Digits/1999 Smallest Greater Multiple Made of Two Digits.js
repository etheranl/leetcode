/**
 * @desc see:https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/description/
 */

/**
 * @param {number} k
 * @param {number} digit1
 * @param {number} digit2
 * @return {number}
 */
var findInteger = function(k, digit1, digit2) {
  const minDigit = Math.min(digit1, digit2);
  const maxDigit = Math.max(digit1, digit2);
  const queue = minDigit !== maxDigit ? [minDigit, maxDigit] : [minDigit];

  while (queue.length > 0) {
    const current = queue.shift();

    if (current === 0 || current > 2147483647) {
      continue;
    }

    if (current > k && current % k === 0) {
      return current;
    }

    queue.push(current * 10 + minDigit);
    if (minDigit !== maxDigit) {
      queue.push(current * 10 + maxDigit);
    }
  }

  return -1;
};
