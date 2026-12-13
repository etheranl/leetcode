/**
 * @desc see:https://leetcode.com/problems/scramble-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var isScramble = function (s1, s2) {
  const memo = new Map();
  const solve = (a, b) => {
    if (a === b) return true;
    const key = a + '|' + b;
    if (memo.has(key)) return memo.get(key);
    const count = new Array(26).fill(0);
    for (let i = 0; i < a.length; i++) {
      count[a.charCodeAt(i) - 97]++;
      count[b.charCodeAt(i) - 97]--;
    }
    let result = false;
    if (count.every((c) => c === 0)) {
      for (let i = 1; i < a.length && !result; i++) {
        result = (solve(a.slice(0, i), b.slice(0, i)) && solve(a.slice(i), b.slice(i))) ||
          (solve(a.slice(0, i), b.slice(b.length - i)) && solve(a.slice(i), b.slice(0, b.length - i)));
      }
    }
    memo.set(key, result);
    return result;
  };
  return solve(s1, s2);
};
