/**
 * @desc see:https://leetcode.com/problems/split-message-based-on-limit/description/
 */

/**
 * @param {string} message
 * @param {number} limit
 * @return {string[]}
 */
var splitMessage = function(message, limit) {
  const n = message.length;
  let digitSum = 0;

  for (let parts = 1; parts <= n; parts++) {
    digitSum += String(parts).length;
    const indexLength = String(parts).length * parts;
    const formatLength = 3 * parts;

    if (limit * parts - (digitSum + indexLength + formatLength) >= n) {
      const result = [];
      let index = 0;

      for (let i = 1; i <= parts; i++) {
        const suffix = `<${i}/${parts}>`;
        const chars = limit - suffix.length;
        result.push(message.slice(index, index + chars) + suffix);
        index += chars;
      }

      return result;
    }
  }

  return [];
};
