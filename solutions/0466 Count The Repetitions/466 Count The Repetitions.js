/**
 * @desc see:https://leetcode.com/problems/count-the-repetitions/description/
 */

/**
 * @param {string} s1
 * @param {number} n1
 * @param {string} s2
 * @param {number} n2
 * @return {number}
 */
var getMaxRepetitions = function (s1, n1, s2, n2) {
  const seen = new Map();
  let count = 0, index = 0, jumped = false;
  for (let k = 1; k <= n1; k++) {
    for (const ch of s1) {
      if (ch === s2[index] && ++index === s2.length) {
        index = 0;
        count++;
      }
    }
    if (jumped) continue;
    if (!seen.has(index)) {
      seen.set(index, [k, count]);
      continue;
    }
    const [prevK, prevCount] = seen.get(index);
    const loops = Math.floor((n1 - k) / (k - prevK));
    count += loops * (count - prevCount);
    k += loops * (k - prevK);
    jumped = true;
  }
  return Math.floor(count / n2);
};
