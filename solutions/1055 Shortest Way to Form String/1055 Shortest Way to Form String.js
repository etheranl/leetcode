/**
 * @desc see:https://leetcode.com/problems/shortest-way-to-form-string/description/
 */

/**
 * @param {string} source
 * @param {string} target
 * @return {number}
 */
var shortestWay = function(source, target) {
  const sourceSet = new Set(source);

  for (const char of target) {
    if (!sourceSet.has(char)) {
      return -1;
    }
  }

  let subsequences = 0;
  let targetIndex = 0;

  while (targetIndex < target.length) {
    let sourceIndex = 0;
    const startTargetIndex = targetIndex;

    while (sourceIndex < source.length && targetIndex < target.length) {
      if (source[sourceIndex] === target[targetIndex]) {
        targetIndex++;
      }
      sourceIndex++;
    }

    if (targetIndex === startTargetIndex) {
      return -1;
    }

    subsequences++;
  }

  return subsequences;
};
