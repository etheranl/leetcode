/**
 * @desc see:https://leetcode.com/problems/restore-ip-addresses/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var restoreIpAddresses = function (s) {
  const result = [], parts = [];
  const dfs = (start) => {
    if (parts.length === 4) {
      if (start === s.length) result.push(parts.join('.'));
      return;
    }
    for (let len = 1; len <= 3 && start + len <= s.length; len++) {
      const part = s.slice(start, start + len);
      if ((len > 1 && part[0] === '0') || Number(part) > 255) break;
      parts.push(part);
      dfs(start + len);
      parts.pop();
    }
  };
  dfs(0);
  return result;
};
