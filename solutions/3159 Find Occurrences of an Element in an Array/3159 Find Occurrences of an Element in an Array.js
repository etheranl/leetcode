/**
 * @desc see:https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @param {number} x
 * @return {number[]}
 */
function occurrencesOfElement(nums, queries, x) {
    const ids = nums.map((v, i)=>v === x ? i : -1).filter((v)=>v !== -1);
    return queries.map((i)=>ids[i - 1] ?? -1);
}
