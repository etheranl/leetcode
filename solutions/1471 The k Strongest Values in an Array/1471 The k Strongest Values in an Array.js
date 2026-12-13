/**
 * @desc see:https://leetcode.com/problems/the-k-strongest-values-in-an-array/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number[]}
 */
function getStrongest(arr, k) {
    arr.sort((a, b)=>a - b);
    const m = arr[arr.length - 1 >> 1];
    return arr.sort((a, b)=>Math.abs(b - m) - Math.abs(a - m) || b - a).slice(0, k);
}
