/**
 * @desc see:https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/description/
 */

/**
 * @param {number} label
 * @return {number[]}
 */
var pathInZigZagTree = function(label) {
  const result = [];
  let current = label;

  while (current >= 1) {
    result.unshift(current);
    const level = Math.floor(Math.log2(current));
    current = Math.floor(((2 ** (level + 1)) - 1 + (2 ** level) - current) / 2);
  }

  return result;
};
