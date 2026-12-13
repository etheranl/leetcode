/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/
 */

/**
 * @param {number[]} team
 * @param {number} dist
 * @return {number}
 */
var catchMaximumAmountofPeople = function(team, dist) {
  const catchers = [];
  const targets = [];

  for (let i = 0; i < team.length; i++) {
    if (team[i] === 1) {
      catchers.push(i);
    } else {
      targets.push(i);
    }
  }

  let result = 0;
  let targetIndex = 0;
  for (const catcherPos of catchers) {
    while (targetIndex < targets.length && targets[targetIndex] < catcherPos - dist) {
      targetIndex++;
    }

    if (targetIndex < targets.length && targets[targetIndex] <= catcherPos + dist) {
      result++;
      targetIndex++;
    }
  }

  return result;
};
