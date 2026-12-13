/**
 * @desc see:https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarraySum = function(nums) {
    let result = -Infinity;
    let curr = 0;
    let mn = 0;
    let mn0 = 0;
    const mn1 = new Map();
    for (const x of nums) {
        curr += x;
        if (curr - mn > result) result = curr - mn;
        if (x < 0) {
            const prev = mn1.get(x) ?? 0;
            const next = (prev < mn0 ? prev : mn0) + x;
            mn1.set(x, next);
            if (next < mn) mn = next;
        }
        if (curr < mn0) mn0 = curr;
        if (mn0 < mn) mn = mn0;
    }
    return result;
};
