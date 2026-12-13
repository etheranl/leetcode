/**
 * @desc see:https://leetcode.com/problems/plates-between-candles/description/
 */

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var platesBetweenCandles = function(s, queries) {
  const n = s.length;
  const prefixPlates = new Array(n + 1).fill(0);
  const leftCandle = new Array(n).fill(-1);
  const rightCandle = new Array(n).fill(-1);

  for (let i = 0, candle = -1; i < n; i++) {
    prefixPlates[i + 1] = prefixPlates[i] + (s[i] === '*' ? 1 : 0);
    if (s[i] === '|') candle = i;
    leftCandle[i] = candle;
  }

  for (let i = n - 1, candle = -1; i >= 0; i--) {
    if (s[i] === '|') candle = i;
    rightCandle[i] = candle;
  }

  const result = new Array(queries.length).fill(0);
  for (let i = 0; i < queries.length; i++) {
    const [start, end] = queries[i];
    const left = rightCandle[start];
    const right = leftCandle[end];
    if (left !== -1 && right !== -1 && left < right) {
      result[i] = prefixPlates[right] - prefixPlates[left];
    }
  }

  return result;
};
