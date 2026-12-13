/**
 * @desc see:https://leetcode.com/problems/the-skyline-problem/description/
 */

/**
 * @param {number[][]} buildings
 * @return {number[][]}
 */
var getSkyline = function (buildings) {
  const merge = (left, right) => {
    const result = [];
    let i = 0, j = 0, h1 = 0, h2 = 0;
    while (i < left.length && j < right.length) {
      let x;
      if (left[i][0] < right[j][0]) {
        x = left[i][0];
        h1 = left[i++][1];
      } else if (left[i][0] > right[j][0]) {
        x = right[j][0];
        h2 = right[j++][1];
      } else {
        x = left[i][0];
        h1 = left[i++][1];
        h2 = right[j++][1];
      }
      const h = Math.max(h1, h2);
      if (!result.length || result[result.length - 1][1] !== h) result.push([x, h]);
    }
    while (i < left.length) result.push(left[i++]);
    while (j < right.length) result.push(right[j++]);
    return result;
  };
  const solve = (lo, hi) => {
    if (lo === hi) {
      const [l, r, h] = buildings[lo];
      return [[l, h], [r, 0]];
    }
    const mid = (lo + hi) >> 1;
    return merge(solve(lo, mid), solve(mid + 1, hi));
  };
  return solve(0, buildings.length - 1);
};
