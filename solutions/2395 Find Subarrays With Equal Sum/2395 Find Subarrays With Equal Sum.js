/**
 * @desc see:https://leetcode.com/problems/find-subarrays-with-equal-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function findSubarrays(nums) {
    const vis = new Set();
    for(let i = 1; i < nums.length; ++i){
        const x = nums[i - 1] + nums[i];
        if (vis.has(x)) {
            return true;
        }
        vis.add(x);
    }
    return false;
}
