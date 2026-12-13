/**
 * @desc see:https://leetcode.com/problems/longest-uncommon-subsequence-ii/description/
 */

/**
 * @param {string[]} strs
 * @return {number}
 */
var findLUSlength = function (strs) {
  const isSubsequence = (a, b) => {
    let i = 0;
    for (let j = 0; j < b.length && i < a.length; j++) if (a[i] === b[j]) i++;
    return i === a.length;
  };
  let best = -1;
  for (let i = 0; i < strs.length; i++) {
    if (strs[i].length <= best) continue;
    if (strs.every((other, j) => j === i || !isSubsequence(strs[i], other))) best = strs[i].length;
  }
  return best;
};
