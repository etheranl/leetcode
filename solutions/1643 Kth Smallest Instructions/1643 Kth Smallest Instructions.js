/**
 * @desc see:https://leetcode.com/problems/kth-smallest-instructions/description/
 */

/**
 * @param {number[]} destination
 * @param {number} k
 * @return {string}
 */
var kthSmallestPath = function(destination, k) {
  let verticalMoves = destination[0];
  let horizontalMoves = destination[1];
  const totalMoves = verticalMoves + horizontalMoves;
  let path = '';

  for (let i = 0; i < totalMoves; i++) {
    if (horizontalMoves === 0) {
      path += 'V';
      verticalMoves--;
      continue;
    }
    const combinations = calculateCombinations(
      verticalMoves + horizontalMoves - 1,
      horizontalMoves - 1
    );
    if (k <= combinations) {
      path += 'H';
      horizontalMoves--;
    } else {
      path += 'V';
      verticalMoves--;
      k -= combinations;
    }
  }

  return path;
};

function calculateCombinations(n, r) {
  if (r < 0 || r > n) return 0;
  let result = 1;
  for (let i = 1; i <= r; i++) {
    result = result * (n - i + 1) / i;
  }
  return Math.floor(result);
}
