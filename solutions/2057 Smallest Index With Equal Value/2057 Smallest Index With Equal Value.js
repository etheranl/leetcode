/**
 * @desc see:https://leetcode.com/problems/smallest-index-with-equal-value/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function smallestEqual(nums) {
    for(let i = 0; i < nums.length; ++i){
        if (i % 10 === nums[i]) {
            return i;
        }
    }
    return -1;
}
