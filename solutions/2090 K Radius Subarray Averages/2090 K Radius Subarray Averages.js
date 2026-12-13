/**
 * @desc see:https://leetcode.com/problems/k-radius-subarray-averages/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function getAverages(nums, k) {
    const n = nums.length;
    const ans = Array(n).fill(-1);
    let s = 0;
    for(let i = 0; i < n; ++i){
        s += nums[i];
        if (i >= k * 2) {
            ans[i - k] = Math.floor(s / (k * 2 + 1));
            s -= nums[i - k * 2];
        }
    }
    return ans;
}
