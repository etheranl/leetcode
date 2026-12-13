/**
 * @desc see:https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} limit
 * @param {number} goal
 * @return {number}
 */
function minElements(nums, limit, goal) {
    const sum = nums.reduce((r, v)=>r + v, 0);
    const diff = Math.abs(goal - sum);
    return Math.floor((diff + limit - 1) / limit);
}
