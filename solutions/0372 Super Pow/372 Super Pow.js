/**
 * @desc see:https://leetcode.com/problems/super-pow/description/
 */

/**
 * @param {number} a
 * @param {number[]} b
 * @return {number}
 */
var superPow = function (a, b) {
  const MOD = 1337;
  const pow = (base, exp) => {
    let result = 1;
    base %= MOD;
    for (let i = 0; i < exp; i++) result = (result * base) % MOD;
    return result;
  };
  let result = 1;
  for (const digit of b) result = (pow(result, 10) * pow(a, digit)) % MOD;
  return result;
};
