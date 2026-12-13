/**
 * @desc see:https://leetcode.com/problems/keep-multiplying-found-values-by-two/description/
 */

/**
 * @param {number[]} nums
 * @param {number} original
 * @return {number}
 */
function findFinalValue(nums, original) {
    const s = new Set([
        ...nums
    ]);
    while(s.has(original)){
        original <<= 1;
    }
    return original;
}
