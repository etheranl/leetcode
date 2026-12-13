/**
 * @desc see:https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var maxSum = function(nums, k, m) {
    const n = nums.length;
    const prefix = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    let dp = new Array(n + 1).fill(-Infinity);
    dp[0] = 0;
    for (let i = 1; i <= k; i++) {
        const newDp = new Array(n + 1).fill(-Infinity);
        let mx = -Infinity;
        const start = i * m - 1;
        for (let j = start; j < n; j++) {
            if (dp[j + 1 - m] > mx) mx = dp[j + 1 - m];
            let best = prefix[j + 1] - prefix[j + 1 - m] + mx;
            if (j !== start) {
                const ext = newDp[j] + nums[j];
                if (ext > best) best = ext;
            }
            newDp[j + 1] = best;
        }
        dp = newDp;
    }
    let ans = -Infinity;
    for (let i = k * m; i <= n; i++) {
        if (dp[i] > ans) ans = dp[i];
    }
    return ans;
};
