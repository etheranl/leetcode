/**
 * @desc see:https://leetcode.com/problems/remove-boxes/description/
 */

/**
 * @param {number[]} boxes
 * @return {number}
 */
var removeBoxes = function (boxes) {
  const n = boxes.length, memo = new Int32Array(n * n * n);
  const solve = (l, r, k) => {
    if (l > r) return 0;
    while (l < r && boxes[r - 1] === boxes[r]) {
      r--;
      k++;
    }
    const key = (l * n + r) * n + k;
    if (memo[key]) return memo[key];
    let best = solve(l, r - 1, 0) + (k + 1) * (k + 1);
    for (let i = l; i < r; i++) {
      if (boxes[i] === boxes[r]) best = Math.max(best, solve(l, i, k + 1) + solve(i + 1, r - 1, 0));
    }
    return (memo[key] = best);
  };
  return solve(0, n - 1, 0);
};
