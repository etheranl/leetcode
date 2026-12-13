/**
 * @desc see:https://leetcode.com/problems/permutation-in-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function (s1, s2) {
  if (s1.length > s2.length) return false;
  const count = new Array(26).fill(0);
  let diff = 0;
  const shift = (code, delta) => {
    if (count[code] === 0) diff++;
    count[code] += delta;
    if (count[code] === 0) diff--;
  };
  for (let i = 0; i < s1.length; i++) {
    shift(s1.charCodeAt(i) - 97, 1);
    shift(s2.charCodeAt(i) - 97, -1);
  }
  if (diff === 0) return true;
  for (let i = s1.length; i < s2.length; i++) {
    shift(s2.charCodeAt(i) - 97, -1);
    shift(s2.charCodeAt(i - s1.length) - 97, 1);
    if (diff === 0) return true;
  }
  return false;
};
