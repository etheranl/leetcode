/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-sum-of-node-values/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} edges
 * @return {number}
 */
function maximumValueSum(nums, k, edges) {
    let [f0, f1] = [
        0,
        -Infinity
    ];
    for (const x of nums){
        [f0, f1] = [
            Math.max(f0 + x, f1 + (x ^ k)),
            Math.max(f1 + x, f0 + (x ^ k))
        ];
    }
    return f0;
}
