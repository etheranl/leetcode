/**
 * @desc see:https://leetcode.com/problems/sort-by/description/
 */

/**
 * @param {Array} arr
 * @param {Function} fn
 * @return {Array}
 */
function sortBy(arr, fn) {
    return arr.sort((a, b)=>fn(a) - fn(b));
}
