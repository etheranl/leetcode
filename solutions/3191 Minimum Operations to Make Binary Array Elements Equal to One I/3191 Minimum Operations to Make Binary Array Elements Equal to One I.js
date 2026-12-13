/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (nums[i] === 0) {
            if (i + 2 >= n) {
                return -1;
            }
            nums[i + 1] ^= 1;
            nums[i + 2] ^= 1;
            ++ans;
        }
    }
    return ans;
}
