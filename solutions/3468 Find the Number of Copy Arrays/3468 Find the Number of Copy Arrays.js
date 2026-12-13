/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-copy-arrays/description/
 */

/**
 * @param {number[]} original
 * @param {number[][]} bounds
 * @return {number}
 */
var countArrays = function(original, bounds) {
    let left = bounds[0][0];
    let right = bounds[0][1];
    for (let i = 1; i < original.length; i++) {
        const diff = original[i] - original[i - 1];
        const nl = left + diff;
        const nr = right + diff;
        left = nl > bounds[i][0] ? nl : bounds[i][0];
        right = nr < bounds[i][1] ? nr : bounds[i][1];
        if (left > right) return 0;
    }
    return right - left + 1;
};
