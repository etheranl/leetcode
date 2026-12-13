/**
 * @desc see:https://leetcode.com/problems/find-the-index-of-the-large-integer/description/
 */

/**
 * @param {ArrayReader} reader
 * @return {number}
 */
var getIndex = function(reader) {
  const n = reader.length();
  let left = 0;
  let right = n - 1;

  while (left < right) {
    const length = right - left + 1;
    const mid = Math.floor((left + right) / 2);

    if (length % 2 === 1) {
      const comparison = reader.compareSub(left, mid - 1, mid + 1, right);
      if (comparison === 0) {
        return mid;
      } else if (comparison === 1) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      const comparison = reader.compareSub(left, mid, mid + 1, right);
      if (comparison === 1) {
        right = mid;
      } else {
        left = mid + 1;
      }
    }
  }

  return left;
};
