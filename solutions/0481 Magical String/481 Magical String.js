/**
 * @desc see:https://leetcode.com/problems/magical-string/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var magicalString = function (n) {
  const s = [1, 2, 2];
  let head = 2, ones = 1;
  while (s.length < n) {
    const next = s[s.length - 1] === 1 ? 2 : 1;
    for (let i = 0; i < s[head] && s.length < n; i++) {
      s.push(next);
      if (next === 1) ones++;
    }
    head++;
  }
  return ones;
};
