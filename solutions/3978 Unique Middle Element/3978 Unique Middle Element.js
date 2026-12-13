/**
 * @desc see:https://leetcode.com/problems/unique-middle-element/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isMiddleElementUnique(nums) {
    let cnt = 0;
    for (const x of nums){
        if (x === nums[nums.length >> 1]) {
            ++cnt;
        }
    }
    return cnt === 1;
}
