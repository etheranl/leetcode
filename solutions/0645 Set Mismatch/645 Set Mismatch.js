/**
 * @desc see:https://leetcode.com/problems/set-mismatch/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findErrorNums(nums) {
    const n = nums.length;
    const s1 = n * (n + 1) >> 1;
    const s2 = [
        ...new Set(nums)
    ].reduce((a, b)=>a + b);
    const s = nums.reduce((a, b)=>a + b);
    return [
        s - s2,
        s1 - s2
    ];
}
