/**
 * @desc see:https://leetcode.com/problems/super-ugly-number/description/
 */

/**
 * @param {number} n
 * @param {number[]} primes
 * @return {number}
 */
var nthSuperUglyNumber = function (n, primes) {
  const ugly = [1], idx = new Array(primes.length).fill(0);
  while (ugly.length < n) {
    let next = Infinity;
    for (let i = 0; i < primes.length; i++) next = Math.min(next, ugly[idx[i]] * primes[i]);
    ugly.push(next);
    for (let i = 0; i < primes.length; i++) if (ugly[idx[i]] * primes[i] === next) idx[i]++;
  }
  return ugly[n - 1];
};
