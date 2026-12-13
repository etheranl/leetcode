/**
 * @desc see:https://leetcode.com/problems/remove-elements-by-type-and-color/description/
 */

/**
 * @param {number[]} types
 * @param {number[]} colors
 * @param {number[]} groupSize
 * @return {boolean}
 */
var canRemoveAll = function(types, colors, groupSize) {
  const n = types.length;
  const stkIdx = [];
  const stkCnt = [];
  for (let i = 0; i < n; i++) {
    const t = types[i], c = colors[i];
    const len = stkIdx.length;
    if (len > 0 && types[stkIdx[len - 1]] === t && colors[stkIdx[len - 1]] === c) {
      if (++stkCnt[len - 1] === groupSize[t]) {
        stkIdx.pop();
        stkCnt.pop();
      }
    } else if (groupSize[t] > 1) {
      stkIdx.push(i);
      stkCnt.push(1);
    }
  }
  return stkIdx.length === 0;
};
