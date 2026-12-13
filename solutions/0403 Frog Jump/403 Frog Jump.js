/**
 * @desc see:https://leetcode.com/problems/frog-jump/description/
 */

/**
 * @param {number[]} stones
 * @return {boolean}
 */
var canCross = function (stones) {
  const jumps = new Map(stones.map((stone) => [stone, new Set()]));
  jumps.get(0).add(0);
  for (const stone of stones) {
    for (const k of jumps.get(stone)) {
      for (const step of [k - 1, k, k + 1]) {
        if (step > 0 && jumps.has(stone + step)) jumps.get(stone + step).add(step);
      }
    }
  }
  return jumps.get(stones[stones.length - 1]).size > 0;
};
