/**
 * @desc see:https://leetcode.com/problems/array-reduce-transformation/description/
 */

/**
 * @param {number[]} nums
 * @param {Function} fn
 * @param {number} init
 * @return {number}
 */
function reduce(nums, fn, init) {
    let acc = init;
    for (const x of nums){
        acc = fn(acc, x);
    }
    return acc;
}
