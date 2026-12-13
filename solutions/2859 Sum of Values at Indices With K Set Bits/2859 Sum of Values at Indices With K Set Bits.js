/**
 * @desc see:https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function sumIndicesWithKSetBits(nums, k) {
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        if (bitCount(i) === k) {
            ans += nums[i];
        }
    }
    return ans;
}
function bitCount(n) {
    let count = 0;
    while(n){
        n &= n - 1;
        count++;
    }
    return count;
}
