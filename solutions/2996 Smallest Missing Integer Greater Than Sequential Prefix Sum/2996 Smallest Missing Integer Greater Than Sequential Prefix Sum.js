/**
 * @desc see:https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var missingInteger = function (nums) {
    let s = nums[0];
    for (let j = 1; j < nums.length && nums[j] === nums[j - 1] + 1; ++j) {
        s += nums[j];
    }

    const m = 51;
    const st = new Array(m).fill(false);
    for (const x of nums) {
        st[x] = true;
    }

    while (s < m && st[s]) {
        ++s;
    }
    return s;
};
