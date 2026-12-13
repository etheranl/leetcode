/**
 * @desc see:https://leetcode.com/problems/transform-array-using-pair-operations/description/
 */

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {boolean}
 */
function canTransform(source, target) {
    return source.reduce((s, x)=>s + BigInt(x), 0n) === target.reduce((s, x)=>s + BigInt(x), 0n);
}
