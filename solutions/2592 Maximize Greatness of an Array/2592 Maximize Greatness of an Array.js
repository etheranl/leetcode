/**
 * @desc see:https://leetcode.com/problems/maximize-greatness-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximizeGreatness(nums) {
    nums.sort((a, b)=>a - b);
    let i = 0;
    for (const x of nums){
        if (x > nums[i]) {
            i += 1;
        }
    }
    return i;
}
