/**
 * @desc see:https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minimumSubarrayLength(nums, k) {
    const n = nums.length;
    let ans = n + 1;
    const cnt = new Array(32).fill(0);
    for(let i = 0, j = 0, s = 0; j < n; ++j){
        s |= nums[j];
        for(let h = 0; h < 32; ++h){
            if ((nums[j] >> h & 1) === 1) {
                ++cnt[h];
            }
        }
        for(; s >= k && i <= j; ++i){
            ans = Math.min(ans, j - i + 1);
            for(let h = 0; h < 32; ++h){
                if ((nums[i] >> h & 1) === 1 && --cnt[h] === 0) {
                    s ^= 1 << h;
                }
            }
        }
    }
    return ans === n + 1 ? -1 : ans;
}
