/**
 * @desc see:https://leetcode.com/problems/binary-watch/description/
 */

/**
 * @param {number} turnedOn
 * @return {string[]}
 */
var readBinaryWatch = function (turnedOn) {
  const bits = (x) => {
    let count = 0;
    for (; x; x &= x - 1) count++;
    return count;
  };
  const result = [];
  for (let h = 0; h < 12; h++) {
    for (let m = 0; m < 60; m++) {
      if (bits(h) + bits(m) === turnedOn) result.push(h + ':' + String(m).padStart(2, '0'));
    }
  }
  return result;
};
