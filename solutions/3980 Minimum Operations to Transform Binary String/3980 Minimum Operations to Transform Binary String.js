/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minOperations = function(s1, s2) {
  const n = s1.length;
  if (n === 1 && s1[0] === '1' && s2[0] === '0') return -1;
  let result = 0;
  let changed = false;
  for (let i = 0; i < n; i++) {
    const curr = changed ? '0' : s1[i];
    changed = false;
    if (curr === s2[i]) continue;
    if (curr === '0') {
      result += 1;
    } else if (i + 1 < n) {
      result += s1[i + 1] === '1' ? 1 : 2;
      changed = true;
    } else {
      result += 2;
    }
  }
  return result;
};
