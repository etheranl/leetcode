/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxNumOfMarkedIndices(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let i = 0;
    for(let j = n + 1 >> 1; j < n; ++j){
        if (nums[i] * 2 <= nums[j]) {
            ++i;
        }
    }
    return i * 2;
}
