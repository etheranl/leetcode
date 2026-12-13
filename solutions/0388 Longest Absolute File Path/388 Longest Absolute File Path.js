/**
 * @desc see:https://leetcode.com/problems/longest-absolute-file-path/description/
 */

/**
 * @param {string} input
 * @return {number}
 */
var lengthLongestPath = function (input) {
  const lengths = [0];
  let best = 0;
  for (const line of input.split('\n')) {
    const depth = line.lastIndexOf('\t') + 1, name = line.slice(depth);
    if (name.includes('.')) best = Math.max(best, lengths[depth] + name.length);
    else lengths[depth + 1] = lengths[depth] + name.length + 1;
  }
  return best;
};
