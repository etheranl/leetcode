/**
 * @desc see:https://leetcode.com/problems/zero-array-transformation-iv/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var minZeroArray = function(nums, queries) {
    const n = nums.length;
    const q = queries.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const target = nums[i];
        if (target === 0) continue;
        const targetBit = 1n << BigInt(target);
        const limitMask = (targetBit << 1n) - 1n;
        let mask = 1n;
        let found = -1;
        for (let k = 0; k < q; k++) {
            const [l, r, val] = queries[k];
            if (l <= i && i <= r) {
                mask = (mask | (mask << BigInt(val))) & limitMask;
                if ((mask & targetBit) !== 0n) {
                    found = k + 1;
                    break;
                }
            }
        }
        if (found === -1) return -1;
        if (found > ans) ans = found;
    }
    return ans;
};
