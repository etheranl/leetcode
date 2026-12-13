/**
 * @desc see:https://leetcode.com/problems/find-array-given-subset-sums/description/
 */

/**
* @param {number} n
* @param {number[]} sums
* @return {number[]}
*/
var recoverArray = function(n, sums) {
  sums.sort((a, b) => a - b);

  const result = [];
  while (result.length < n) {
    const diff = sums[1] - sums[0];

    const withNum = [];
    const withoutNum = [];
    const freq = new Map();
    for (const sum of sums) {
      freq.set(sum, (freq.get(sum) || 0) + 1);
    }

    for (const sum of sums) {
      if (freq.get(sum) > 0) {
        freq.set(sum, freq.get(sum) - 1);

        if (freq.get(sum + diff) > 0) {
          freq.set(sum + diff, freq.get(sum + diff) - 1);
          withoutNum.push(sum);
          withNum.push(sum + diff);
        } else {
          return [];
        }
      }
    }

    if (withoutNum.includes(0)) {
      result.push(diff);
      sums = withoutNum;
    } else {
      result.push(-diff);
      sums = withNum;
    }
  }

  return result;
};
