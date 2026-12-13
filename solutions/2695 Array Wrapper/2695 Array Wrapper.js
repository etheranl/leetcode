/**
 * @desc see:https://leetcode.com/problems/array-wrapper/description/
 */

/**
 * @param {number[]} nums
 * @return {void}
 */
class ArrayWrapper {
    nums;
    s;
    constructor(nums){
        this.nums = nums;
        this.s = nums.reduce((a, b)=>a + b, 0);
    }
    valueOf() {
        return this.s;
    }
    toString() {
        return `[${this.nums}]`;
    }
}
