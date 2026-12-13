/**
 * @desc see:https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var secondsToRemoveOccurrences = function(s) {
  const binary = s.split('');
  let result = 0;

  while (binary.join('').includes('01')) {
    for (let i = 0; i < binary.length - 1; i++) {
      if (binary[i] === '0' && binary[i + 1] === '1') {
        binary[i] = '1';
        binary[i + 1] = '0';
        i++;
      }
    }
    result++;
  }

  return result;
};
