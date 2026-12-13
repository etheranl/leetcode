/**
 * @desc see:https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var smallestValue = function(n) {
  while (true) {
    const next = sumPrimeFactors(n);
    if (next === n) return n;
    n = next;
  }

  function sumPrimeFactors(num) {
    let sum = 0;
    for (let i = 2; i * i <= num; i++) {
      while (num % i === 0) {
        sum += i;
        num /= i;
      }
    }
    if (num > 1) sum += num;
    return sum;
  }
};
