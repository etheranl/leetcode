/**
 * @desc see:https://leetcode.com/problems/count-of-interesting-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} modulo
 * @param {number} k
 * @return {number}
 */
function countInterestingSubarrays(nums, modulo, k) {
    const arr = [];
    for (const x of nums){
        arr.push(x % modulo === k ? 1 : 0);
    }
    const cnt = new Map();
    cnt.set(0, 1);
    let ans = 0;
    let s = 0;
    for (const x of arr){
        s += x;
        ans += cnt.get((s - k + modulo) % modulo) || 0;
        cnt.set(s % modulo, (cnt.get(s % modulo) || 0) + 1);
    }
    return ans;
}
