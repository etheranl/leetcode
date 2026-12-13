/**
 * @desc see:https://leetcode.com/problems/maximize-cyclic-partition-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function(nums, k) {
    const n = nums.length;
    const limit = Math.min(k, n >> 1);
    if (limit === 0) return 0;

    const solve = (base) => {
        let dp = new Float64Array(n + 1);
        let newDp = new Float64Array(n + 1);
        let result = 0;
        for (let i = 0; i < limit; i++) {
            newDp.fill(-Infinity);
            let x = -Infinity;
            let y = -Infinity;
            for (let j = i; j < n; j++) {
                const v = nums[(base + j) % n];
                const d = dp[j];
                if (d - v > x) x = d - v;
                if (d + v > y) y = d + v;
                let best = newDp[j];
                if (x + v > best) best = x + v;
                if (y - v > best) best = y - v;
                newDp[j + 1] = best;
            }
            const tmp = dp;
            dp = newDp;
            newDp = tmp;
            if (dp[n] > result) result = dp[n];
        }
        return result;
    };

    let minIdx = 0;
    for (let i = 1; i < n; i++) {
        if (nums[i] < nums[minIdx]) minIdx = i;
    }
    return Math.max(solve(minIdx), solve((minIdx + 1) % n));
};
