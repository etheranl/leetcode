/**
 * @desc see:https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxScore(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let s = 0;
    for(let i = 0; i < n; ++i){
        s += nums[n - i - 1];
        if (s <= 0) {
            return i;
        }
    }
    return n;
}
