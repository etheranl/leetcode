/**
 * @desc see:https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/description/
 */

/**
 * @param {number[][]} encoded1
 * @param {number[][]} encoded2
 * @return {number[][]}
 */
var findRLEArray = function(encoded1, encoded2) {
  const result = [];
  let i = 0;
  let j = 0;
  let freq1 = 0;
  let freq2 = 0;

  while (i < encoded1.length && j < encoded2.length) {
    if (freq1 === 0) {
      freq1 = encoded1[i][1];
    }
    if (freq2 === 0) {
      freq2 = encoded2[j][1];
    }

    const product = encoded1[i][0] * encoded2[j][0];
    const minFreq = Math.min(freq1, freq2);
    if (result.length > 0 && result[result.length - 1][0] === product) {
      result[result.length - 1][1] += minFreq;
    } else {
      result.push([product, minFreq]);
    }

    freq1 -= minFreq;
    freq2 -= minFreq;

    if (freq1 === 0) i++;
    if (freq2 === 0) j++;
  }

  return result;
};
