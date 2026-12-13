/**
 * @desc see:https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValue = function(nums) {
    let prefix = 0;
    let mn = 0;
    let maxEven = -Infinity;
    let maxOdd = 0;
    for (let i = 0; i < nums.length; i++) {
        if ((i & 1) === 0) {
            prefix += nums[i];
            if (maxEven !== -Infinity) {
                const diff = prefix - maxEven;
                if (diff < mn) mn = diff;
            }
            if (prefix > maxEven) maxEven = prefix;
        } else {
            prefix -= nums[i];
            const diff = prefix - maxOdd;
            if (diff < mn) mn = diff;
            if (prefix > maxOdd) maxOdd = prefix;
        }
    }
    return prefix - 2 * mn;
};
