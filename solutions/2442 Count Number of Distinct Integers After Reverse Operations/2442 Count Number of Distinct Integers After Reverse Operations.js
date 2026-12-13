/**
 * @desc see:https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countDistinctIntegers(nums) {
    const n = nums.length;
    for(let i = 0; i < n; i++){
        nums.push(Number([
            ...nums[i] + ''
        ].reverse().join('')));
    }
    return new Set(nums).size;
}
