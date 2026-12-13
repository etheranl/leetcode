/**
 * @desc see:https://leetcode.com/problems/maximal-rectangle/description/
 */

/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function (matrix) {
  const n = matrix[0].length, heights = new Array(n + 1).fill(0);
  let best = 0;
  for (const row of matrix) {
    for (let j = 0; j < n; j++) heights[j] = row[j] === '1' ? heights[j] + 1 : 0;
    const stack = [];
    for (let j = 0; j <= n; j++) {
      while (stack.length && heights[stack[stack.length - 1]] >= heights[j]) {
        const height = heights[stack.pop()];
        const left = stack.length ? stack[stack.length - 1] : -1;
        best = Math.max(best, height * (j - left - 1));
      }
      stack.push(j);
    }
  }
  return best;
};
