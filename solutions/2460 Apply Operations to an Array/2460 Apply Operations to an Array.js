/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function applyOperations(nums) {
    const n = nums.length;
    for(let i = 0; i < n - 1; ++i){
        if (nums[i] === nums[i + 1]) {
            nums[i] <<= 1;
            nums[i + 1] = 0;
        }
    }
    const ans = Array(n).fill(0);
    let i = 0;
    for (const x of nums){
        if (x !== 0) {
            ans[i++] = x;
        }
    }
    return ans;
}
