/**
 * @desc see:https://leetcode.com/problems/split-concatenated-strings/description/
 */

/**
 * @param {string[]} strs
 * @return {string}
 */
var splitLoopedString = function(strs) {
  const normalized = strs.map(str => {
    const reversed = str.split('').reverse().join('');
    return str > reversed ? str : reversed;
  });

  let result = '';
  for (let i = 0; i < normalized.length; i++) {
    const current = normalized[i];
    const prefix = normalized.slice(i + 1).join('') + normalized.slice(0, i).join('');
    const original = current;
    const reversed = current.split('').reverse().join('');

    for (const str of [original, reversed]) {
      for (let j = 0; j <= str.length; j++) {
        const candidate = str.slice(j) + prefix + str.slice(0, j);
        if (candidate > result) {
          result = candidate;
        }
      }
    }
  }

  return result;
};
