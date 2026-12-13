/**
 * @desc see:https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function sumDivisibleByK(nums, k) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    let ans = 0;
    for (const [x, v] of cnt.entries()){
        if (v % k === 0) {
            ans += x * v;
        }
    }
    return ans;
}
