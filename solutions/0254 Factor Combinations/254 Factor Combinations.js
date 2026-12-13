/**
 * @desc see:https://leetcode.com/problems/factor-combinations/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
var getFactors = function(n) {
  const result = [];
  findFactors(n, 2, []);
  return result;

  function findFactors(currentNum, start, combination) {
    for (let i = start; i * i <= currentNum; i++) {
      if (currentNum % i === 0) {
        const nextNum = currentNum / i;
        if (nextNum >= i && nextNum < currentNum) {
          result.push([...combination, i, nextNum]);
          findFactors(nextNum, i, [...combination, i]);
        }
      }
    }
  }
};
