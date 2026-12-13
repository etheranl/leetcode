/**
 * @desc see:https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
function getXORSum(arr1, arr2) {
    const a = arr1.reduce((acc, x)=>acc ^ x);
    const b = arr2.reduce((acc, x)=>acc ^ x);
    return a & b;
}
