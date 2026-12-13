/**
 * @desc see:https://leetcode.com/problems/concatenate-array-with-reverse/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function concatWithReverse(nums) {
    const n = nums.length;
    const ans = new Array(2 * n);
    for(let i = 0; i < n; ++i){
        ans[i] = nums[i];
        ans[i + n] = nums[n - i - 1];
    }
    return ans;
}
