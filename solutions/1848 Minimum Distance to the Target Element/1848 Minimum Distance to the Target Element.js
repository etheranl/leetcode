/**
 * @desc see:https://leetcode.com/problems/minimum-distance-to-the-target-element/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @param {number} start
 * @return {number}
 */
function getMinDistance(nums, target, start) {
    let ans = Infinity;
    for(let i = 0; i < nums.length; ++i){
        if (nums[i] === target) {
            ans = Math.min(ans, Math.abs(i - start));
        }
    }
    return ans;
}
