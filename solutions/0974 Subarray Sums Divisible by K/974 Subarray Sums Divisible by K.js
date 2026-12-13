/**
 * @desc see:https://leetcode.com/problems/subarray-sums-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function subarraysDivByK(nums, k) {
    const cnt = {
        0: 1
    };
    let s = 0;
    let ans = 0;
    for (const x of nums){
        s = ((s + x) % k + k) % k;
        ans += cnt[s] || 0;
        cnt[s] = (cnt[s] || 0) + 1;
    }
    return ans;
}
