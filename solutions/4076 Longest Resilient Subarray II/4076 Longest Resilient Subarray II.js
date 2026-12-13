/**
 * @desc see:https://leetcode.com/problems/longest-resilient-subarray-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function resilientSubarray(nums, k) {
    let ans = 0, cnt = 0;
    for(let i = 0; i < nums.length; i++){
        const x = nums[i] % k;
        if (i > 0 && nums[i - 1] % k === x) {
            cnt++;
        } else {
            cnt = 1;
        }
        if (x * (cnt - 1) % k === 0) {
            ans = Math.max(ans, cnt);
        }
    }
    return ans;
}
