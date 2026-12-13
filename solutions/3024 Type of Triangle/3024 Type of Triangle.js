/**
 * @desc see:https://leetcode.com/problems/type-of-triangle/description/
 */

/**
 * @param {number[]} nums
 * @return {string}
 */
function triangleType(nums) {
    nums.sort((a, b)=>a - b);
    if (nums[0] + nums[1] <= nums[2]) {
        return 'none';
    }
    if (nums[0] === nums[2]) {
        return 'equilateral';
    }
    if (nums[0] === nums[1] || nums[1] === nums[2]) {
        return 'isosceles';
    }
    return 'scalene';
}
