/**
 * @desc see:https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/description/
 */

/**
 * @param {function} read4()
 * @return {function}
 */
var solution = function(read4) {
  let cache = [];
  let cacheIndex = 0;
  let cacheSize = 0;

  /**
    * @param {character[]} buf Destination buffer
    * @param {number} n Number of characters to read
    * @return {number} The number of actual characters read
    */
  return function(buf, n) {
    let charsRead = 0;

    while (charsRead < n) {
      if (cacheIndex >= cacheSize) {
        cache = new Array(4);
        cacheSize = read4(cache);
        cacheIndex = 0;
        if (cacheSize === 0) break;
      }

      buf[charsRead++] = cache[cacheIndex++];
    }

    return charsRead;
  };
};
