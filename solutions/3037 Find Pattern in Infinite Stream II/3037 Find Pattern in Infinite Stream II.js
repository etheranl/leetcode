/**
 * @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/
 */

/**
 * Definition for an infinite stream.
 * class InfiniteStream {
 *     @param {number[]} bits
 *     constructor(bits);
 *
 *     @return {number}
 *     next();
 * }
 */
var findPattern = function(stream, pattern) {
  const patternLength = pattern.length;
  const failureFunction = buildFailureFunction(pattern);
  let streamIndex = 0;
  let patternIndex = 0;

  while (true) {
    const streamBit = stream.next();

    while (patternIndex > 0 && pattern[patternIndex] !== streamBit) {
      patternIndex = failureFunction[patternIndex - 1];
    }

    if (pattern[patternIndex] === streamBit) {
      patternIndex++;
    }

    if (patternIndex === patternLength) {
      return streamIndex - patternLength + 1;
    }

    streamIndex++;
  }

  function buildFailureFunction(pattern) {
    const failure = new Array(pattern.length).fill(0);
    let prefixLength = 0;

    for (let suffixEnd = 1; suffixEnd < pattern.length; suffixEnd++) {
      while (prefixLength > 0 && pattern[prefixLength] !== pattern[suffixEnd]) {
        prefixLength = failure[prefixLength - 1];
      }

      if (pattern[prefixLength] === pattern[suffixEnd]) {
        prefixLength++;
      }

      failure[suffixEnd] = prefixLength;
    }

    return failure;
  }
};
