/**
 * @desc see:https://leetcode.com/problems/assign-cookies/description/
 */

/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function (g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);
  let child = 0;
  for (let i = 0; i < s.length && child < g.length; i++) if (s[i] >= g[child]) child++;
  return child;
};
