/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-averages/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function distinctAverages(nums) {
    nums.sort((a, b)=>a - b);
    const s = new Set();
    const n = nums.length;
    for(let i = 0; i < n >> 1; ++i){
        s.add(nums[i] + nums[n - i - 1]);
    }
    return s.size;
}
