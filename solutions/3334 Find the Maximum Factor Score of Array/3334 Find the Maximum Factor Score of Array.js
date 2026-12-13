/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-factor-score-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxScore(nums) {
    const n = nums.length;
    const sufGcd = Array(n + 1).fill(0);
    const sufLcm = Array(n + 1).fill(1);
    for(let i = n - 1; i >= 0; i--){
        sufGcd[i] = gcd(sufGcd[i + 1], nums[i]);
        sufLcm[i] = lcm(sufLcm[i + 1], nums[i]);
    }
    let ans = sufGcd[0] * sufLcm[0];
    let preGcd = 0, preLcm = 1;
    for(let i = 0; i < n; i++){
        ans = Math.max(ans, gcd(preGcd, sufGcd[i + 1]) * lcm(preLcm, sufLcm[i + 1]));
        preGcd = gcd(preGcd, nums[i]);
        preLcm = lcm(preLcm, nums[i]);
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
function lcm(a, b) {
    return a / gcd(a, b) * b;
}
