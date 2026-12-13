/**
 * @desc see:https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/description/
 */

/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {boolean}
 */
function canBeEqual(target, arr) {
    target.sort();
    arr.sort();
    return target.every((x, i) => x === arr[i]);
}
