/**
 * @desc see:https://leetcode.com/problems/largest-time-for-given-digits/description/
 */

/**
 * @param {number[]} arr
 * @return {string}
 */
var largestTimeFromDigits = function(arr) {
  let result = '';
  helper(arr, new Array(4).fill(false), []);
  return result;

  function helper(digits, used, current) {
    if (current.length === 4) {
      const hours = parseInt(current.slice(0, 2).join(''));
      const minutes = parseInt(current.slice(2).join(''));
      if (hours <= 23 && minutes <= 59) {
        const time = `${current[0]}${current[1]}:${current[2]}${current[3]}`;
        if (time > result) result = time;
      }
      return;
    }

    for (let i = 0; i < digits.length; i++) {
      if (!used[i]) {
        used[i] = true;
        current.push(digits[i]);
        helper(digits, used, current);
        current.pop();
        used[i] = false;
      }
    }
  }
};
