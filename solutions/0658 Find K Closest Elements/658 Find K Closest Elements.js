/**
 * @desc see:https://leetcode.com/problems/find-k-closest-elements/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
function findClosestElements(arr, k, x) {
    arr.sort((a, b)=>Math.abs(a - x) - Math.abs(b - x) || a - b);
    return arr.slice(0, k).sort((a, b)=>a - b);
}
