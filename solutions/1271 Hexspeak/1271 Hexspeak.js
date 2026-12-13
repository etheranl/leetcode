/**
 * @desc see:https://leetcode.com/problems/hexspeak/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
var toHexspeak = function(num) {
  const hex = BigInt(num).toString(16).toUpperCase();
  const validChars = new Set(['0', '1', 'A', 'B', 'C', 'D', 'E', 'F']);

  for (const char of hex) {
    if (!validChars.has(char)) {
      return 'ERROR';
    }
  }

  return hex.replace(/0/g, 'O').replace(/1/g, 'I');
};
