/**
 * @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-i/description/
 */

/**
 * @param {number} n
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var zigZagArrays = function(n, l, r) {
    const MOD = 1000000007;
    const m = r - l + 1;
    let dp = new Int32Array(m).fill(1);
    let next = new Int32Array(m);

    for (let step = 1; step < n; step++) {
        let suf = 0;
        next[0] = 0;
        for (let i = 1; i < m; i++) {
            suf += dp[m - i];
            if (suf >= MOD) suf -= MOD;
            next[i] = suf;
        }
        const tmp = dp;
        dp = next;
        next = tmp;
    }

    let sum = 0;
    for (let i = 0; i < m; i++) {
        sum += dp[i];
        if (sum >= MOD) sum -= MOD;
    }
    return (sum * 2) % MOD;
};
