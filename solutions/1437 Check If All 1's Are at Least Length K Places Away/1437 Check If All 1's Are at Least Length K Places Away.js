/**
 * @desc see:https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function kLengthApart(nums, k) {
    let j = -(k + 1);
    for(let i = 0; i < nums.length; ++i){
        if (nums[i] === 1) {
            if (i - j - 1 < k) {
                return false;
            }
            j = i;
        }
    }
    return true;
}
