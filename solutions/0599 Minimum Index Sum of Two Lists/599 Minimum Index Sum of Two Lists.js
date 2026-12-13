/**
 * @desc see:https://leetcode.com/problems/minimum-index-sum-of-two-lists/description/
 */

/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @return {string[]}
 */
var findRestaurant = function (list1, list2) {
  const index = new Map(list1.map((name, i) => [name, i]));
  let best = Infinity, result = [];
  list2.forEach((name, j) => {
    if (!index.has(name)) return;
    const sum = index.get(name) + j;
    if (sum < best) {
      best = sum;
      result = [name];
    } else if (sum === best) result.push(name);
  });
  return result;
};
