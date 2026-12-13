/**
 * @desc see:https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function(nums) {
    const n = nums.length;
    const INF = 2e9;
    const dp = new Int32Array(n).fill(INF);
    dp[0] = 0;
    for (let i = 1; i + 1 < n; i += 2) {
        const x = nums[i];
        const y = nums[i + 1];
        const mxXY = x > y ? x : y;
        let bestI = INF;
        let bestI1 = INF;
        for (let j = 0; j < i; j++) {
            const c = dp[j];
            const z = nums[j];
            const c1 = c + (z > y ? z : y);
            if (c1 < bestI) bestI = c1;
            const c2 = c + (z > x ? z : x);
            if (c2 < bestI1) bestI1 = c2;
            dp[j] = c + mxXY;
        }
        dp[i] = bestI;
        dp[i + 1] = bestI1;
    }
    const last = n % 2 === 0 ? nums[n - 1] : 0;
    const limit = n % 2 === 0 ? n - 1 : n;
    let ans = INF;
    for (let j = 0; j < limit; j++) {
        const z = nums[j];
        const cand = dp[j] + (z > last ? z : last);
        if (cand < ans) ans = cand;
    }
    return ans;
};
