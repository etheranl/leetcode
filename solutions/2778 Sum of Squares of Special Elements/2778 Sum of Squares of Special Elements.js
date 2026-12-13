/**
 * @desc see:https://leetcode.com/problems/sum-of-squares-of-special-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfSquares(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (n % (i + 1) === 0) {
            ans += nums[i] * nums[i];
        }
    }
    return ans;
}
