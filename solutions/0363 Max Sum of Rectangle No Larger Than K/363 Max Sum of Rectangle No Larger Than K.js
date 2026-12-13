/**
 * @desc see:https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var maxSumSubmatrix = function (matrix, k) {
  const m = matrix.length, n = matrix[0].length;
  let best = -Infinity;
  const lowerBound = (list, value) => {
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] < value) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  for (let left = 0; left < n; left++) {
    const sums = new Array(m).fill(0);
    for (let right = left; right < n; right++) {
      for (let r = 0; r < m; r++) sums[r] += matrix[r][right];
      const prefixes = [0];
      let prefix = 0;
      for (const sum of sums) {
        prefix += sum;
        const at = lowerBound(prefixes, prefix - k);
        if (at < prefixes.length) best = Math.max(best, prefix - prefixes[at]);
        prefixes.splice(lowerBound(prefixes, prefix), 0, prefix);
      }
      if (best === k) return k;
    }
  }
  return best;
};
