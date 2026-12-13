/**
 * @desc see:https://leetcode.com/problems/count-valid-substrings-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function(s) {
  let result = 0;
  let dp0 = -1, dp1 = -1, dp2 = -1;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === 'a') dp0 = i;
    else if (ch === 'b') dp1 = dp0;
    else if (ch === 'c') dp2 = dp1;
    result += i - dp2;
  }
  return result;
};
