/**
 * @desc see:https://leetcode.com/problems/subsequence-sum-after-capping-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean[]}
 */
var subsequenceSumAfterCapping = function(nums, k) {
    const n = nums.length;
    const sorted = nums.slice().sort((a, b) => a - b);
    const ans = new Array(n).fill(false);
    const W = (k >>> 5) + 1;
    const dp = new Uint32Array(W);
    dp[0] = 1;

    let i = 0;
    for (let x = 1; x <= n; x++) {
        while (i < n && sorted[i] < x) {
            const v = sorted[i++];
            if (v <= k) {
                const ws = v >>> 5;
                const bs = v & 31;
                if (bs === 0) {
                    for (let w = W - 1; w >= ws; w--) {
                        dp[w] |= dp[w - ws];
                    }
                } else {
                    const rs = 32 - bs;
                    for (let w = W - 1; w > ws; w--) {
                        dp[w] |= (dp[w - ws] << bs) | (dp[w - ws - 1] >>> rs);
                    }
                    dp[ws] |= dp[0] << bs;
                }
            }
        }
        const rem = n - i;
        const start = Math.max(k % x, k - rem * x);
        for (let j = start; j <= k; j += x) {
            if ((dp[j >>> 5] >>> (j & 31)) & 1) {
                ans[x - 1] = true;
                break;
            }
        }
    }
    return ans;
};
