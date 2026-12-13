/**
 * @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function uniqueXorTriplets(nums) {
    const n = nums.length;
    if (n <= 2) {
        return n;
    }
    return 1 << 32 - Math.clz32(n);
}
