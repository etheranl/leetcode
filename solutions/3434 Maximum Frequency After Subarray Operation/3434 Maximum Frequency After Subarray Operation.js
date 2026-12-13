/**
 * @desc see:https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequency = function(nums, k) {
    const cnt = new Int32Array(51);
    let result = 0;
    for (const x of nums) {
        const best = (cnt[x] > cnt[k] ? cnt[x] : cnt[k]) + 1;
        cnt[x] = best;
        const keep = result + (x === k ? 1 : 0);
        result = keep > best ? keep : best;
    }
    return result;
};
