/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function subarrayGCD(nums, k) {
    let ans = 0;
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        let g = 0;
        for(let j = i; j < n; ++j){
            g = gcd(g, nums[j]);
            if (g === k) {
                ++ans;
            }
        }
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
