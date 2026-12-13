/**
 * @desc see:https://leetcode.com/problems/find-all-anagrams-in-a-string/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function (s, p) {
  const result = [], count = new Array(26).fill(0);
  if (s.length < p.length) return result;
  let diff = 0;
  const shift = (code, delta) => {
    if (count[code] === 0) diff++;
    count[code] += delta;
    if (count[code] === 0) diff--;
  };
  for (let i = 0; i < p.length; i++) {
    shift(p.charCodeAt(i) - 97, 1);
    shift(s.charCodeAt(i) - 97, -1);
  }
  if (diff === 0) result.push(0);
  for (let i = p.length; i < s.length; i++) {
    shift(s.charCodeAt(i) - 97, -1);
    shift(s.charCodeAt(i - p.length) - 97, 1);
    if (diff === 0) result.push(i - p.length + 1);
  }
  return result;
};
