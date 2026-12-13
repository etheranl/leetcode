/**
 * @desc see:https://leetcode.com/problems/flatten-deeply-nested-array/description/
 */

/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */
var flat = function(arr, n) {
    if (!n) {
        return arr;
    }
    const ans = [];
    for (const x of arr){
        if (Array.isArray(x) && n) {
            ans.push(...flat(x, n - 1));
        } else {
            ans.push(x);
        }
    }
    return ans;
};
