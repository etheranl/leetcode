/**
 * @desc see:https://leetcode.com/problems/longest-balanced-subarray-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestBalanced(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const vis = new Set();
        const cnt = Array(2).fill(0);
        for(let j = i; j < n; ++j){
            if (!vis.has(nums[j])) {
                vis.add(nums[j]);
                ++cnt[nums[j] & 1];
            }
            if (cnt[0] === cnt[1]) {
                ans = Math.max(ans, j - i + 1);
            }
        }
    }
    return ans;
}
