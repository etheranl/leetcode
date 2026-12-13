/**
 * @desc see:https://leetcode.com/problems/sort-characters-by-frequency/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
  const count = new Map();
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1]).map(([ch, freq]) => ch.repeat(freq)).join('');
};
