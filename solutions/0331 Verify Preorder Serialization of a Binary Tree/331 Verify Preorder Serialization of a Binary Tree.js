/**
 * @desc see:https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/description/
 */

/**
 * @param {string} preorder
 * @return {boolean}
 */
var isValidSerialization = function (preorder) {
  let slots = 1;
  for (const node of preorder.split(',')) {
    if (slots === 0) return false;
    slots += node === '#' ? -1 : 1;
  }
  return slots === 0;
};
