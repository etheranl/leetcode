/**
 * @desc see:https://leetcode.com/problems/total-score-of-dungeon-runs/description/
 */

/**
 * @param {number} hp
 * @param {number[]} damage
 * @param {number[]} requirement
 * @return {number}
 */
var totalScore = function(hp, damage, requirement) {
  const n = damage.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + damage[i];
  }
  let result = 0;
  for (let i = 0; i < n; i++) {
    const target = prefix[i + 1] + requirement[i] - hp;
    let l = 0, r = i + 1;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (prefix[mid] >= target) {
        r = mid;
      } else {
        l = mid + 1;
      }
    }
    if (l <= i) {
      result += i - l + 1;
    }
  }
  return result;
};
