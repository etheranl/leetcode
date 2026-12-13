/**
 * @desc see:https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxSubarrayLength(nums, k) {
    let ans = 0;
    const cnt = new Map();
    for(let l = 0, r = 0; r < nums.length; ++r){
        cnt.set(nums[r], (cnt.get(nums[r]) ?? 0) + 1);
        while(cnt.get(nums[r]) > k){
            cnt.set(nums[l], cnt.get(nums[l]) - 1);
            ++l;
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
