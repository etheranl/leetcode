/**
 * @desc see:https://leetcode.com/problems/queue-reconstruction-by-height/description/
 */

/**
 * @param {number[][]} people
 * @return {number[][]}
 */
var reconstructQueue = function (people) {
  people.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const queue = [];
  for (const person of people) queue.splice(person[1], 0, person);
  return queue;
};
