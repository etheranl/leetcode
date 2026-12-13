/**
 * @desc see:https://leetcode.com/problems/minimum-average-of-smallest-and-largest-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumAverage(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let ans = Infinity;
    for(let i = 0; i * 2 < n; ++i){
        ans = Math.min(ans, nums[i] + nums[n - 1 - i]);
    }
    return ans / 2;
}
