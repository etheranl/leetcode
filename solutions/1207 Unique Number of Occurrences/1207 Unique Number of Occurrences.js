/**
 * @desc see:https://leetcode.com/problems/unique-number-of-occurrences/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function uniqueOccurrences(arr) {
    const cnt = new Map();
    for (const x of arr){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    return cnt.size === new Set(cnt.values()).size;
}
