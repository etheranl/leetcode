/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/description/
 */

/**
 * @param {number} batchSize
 * @param {number[]} groups
 * @return {number}
 */
var maxHappyGroups = function(batchSize, groups) {
  const remainders = new Array(batchSize).fill(0);
  let result = 0;

  for (const size of groups) {
    remainders[size % batchSize]++;
  }

  result += remainders[0];
  remainders[0] = 0;

  return result + findMaxHappy(remainders, 0);

  function findMaxHappy(remainders, leftover, memo = new Map()) {
    const key = remainders.join(',') + ',' + leftover;
    if (memo.has(key)) return memo.get(key);

    let maxHappy = 0;
    for (let i = 1; i < batchSize; i++) {
      if (remainders[i] === 0) continue;
      remainders[i]--;

      let current = 0;
      if (leftover === 0) current = 1;
      maxHappy = Math.max(
        maxHappy, current + findMaxHappy(remainders, (leftover + i) % batchSize, memo)
      );

      remainders[i]++;
    }

    memo.set(key, maxHappy);
    return maxHappy;
  }
};
