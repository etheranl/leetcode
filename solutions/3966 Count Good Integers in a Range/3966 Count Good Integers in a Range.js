/**
 * @desc see:https://leetcode.com/problems/count-good-integers-in-a-range/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
var goodIntegers = function(l, r, k) {
  const count = (n) => {
    if (n < 0) return 0;
    const s = String(n);
    const len = s.length;
    const digits = new Int32Array(len);
    for (let i = 0; i < len; i++) digits[i] = s.charCodeAt(i) - 48;

    let result = 1;
    let bound = len;
    for (let i = 1; i < len; i++) {
      if (Math.abs(digits[i] - digits[i - 1]) > k) {
        bound = i;
        break;
      }
    }
    if (bound === len) result++;

    const dp = new Float64Array(10);
    const prefix = new Float64Array(11);
    for (let i = len - 1; i >= 0; i--) {
      if (i === len - 1) {
        dp.fill(1);
      } else {
        for (let d = 0; d < 10; d++) {
          const hi = d + k < 9 ? d + k : 9;
          const lo = d - k > 0 ? d - k : 0;
          dp[d] = prefix[hi + 1] - prefix[lo];
        }
      }
      prefix[0] = 0;
      for (let j = 0; j < 10; j++) prefix[j + 1] = prefix[j] + dp[j];

      const upper = i === 0 ? digits[0] - 1 : 9;
      result += prefix[upper + 1] - prefix[1];
      if (i >= 1 && i <= bound) {
        const hi = Math.min(digits[i - 1] + k, digits[i] - 1);
        const lo = Math.max(digits[i - 1] - k, 0);
        if (hi >= lo) result += prefix[hi + 1] - prefix[lo];
      }
    }
    return result;
  };

  return count(r) - count(l - 1);
};
