/**
 * @desc see:https://leetcode.com/problems/count-integers-appearing-in-a-single-block/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countSpecialIntegers(nums) {
    const cnt = Array(101).fill(0);
    for(let i = 0; i < nums.length; ++i){
        if (i === 0 || nums[i] !== nums[i - 1]) {
            ++cnt[nums[i]];
        }
    }
    return cnt.filter((c)=>c === 1).length;
}
