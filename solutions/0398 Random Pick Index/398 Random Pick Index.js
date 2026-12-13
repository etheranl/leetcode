/**
 * @desc see:https://leetcode.com/problems/random-pick-index/description/
 */

/**
 * @param {number[]} nums
 */
var Solution = function (nums) {
  this.positions = new Map();
  nums.forEach((num, i) => {
    if (!this.positions.has(num)) this.positions.set(num, []);
    this.positions.get(num).push(i);
  });
};

/** 
 * @param {number} target
 * @return {number}
 */
Solution.prototype.pick = function (target) {
  const list = this.positions.get(target);
  return list[Math.floor(Math.random() * list.length)];
};
