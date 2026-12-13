/**
 * @desc see:https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
var countCoprime = function(mat) {
    const MOD = 1000000007;
    let mx = 0;
    for (let i = 0; i < mat.length; i++) {
        const row = mat[i];
        for (let j = 0; j < row.length; j++) {
            if (row[j] > mx) mx = row[j];
        }
    }

    const spf = new Int32Array(mx + 1);
    const primes = [];
    for (let i = 2; i <= mx; i++) {
        if (spf[i] === 0) {
            spf[i] = i;
            primes.push(i);
        }
        for (let j = 0; j < primes.length; j++) {
            const p = primes[j];
            if (i * p > mx || p > spf[i]) break;
            spf[i * p] = p;
        }
    }

    const mu = new Int8Array(mx + 1);
    mu[1] = 1;
    for (let i = 2; i <= mx; i++) {
        const p = spf[i];
        const prev = i / p;
        mu[i] = spf[prev] === p ? 0 : -mu[prev];
    }

    const dp = new Float64Array(mx + 1).fill(1);
    const cnt = new Int32Array(mx + 1);
    for (let r = 0; r < mat.length; r++) {
        const row = mat[r];
        cnt.fill(0);
        for (let c = 0; c < row.length; c++) cnt[row[c]]++;
        for (let i = 1; i <= mx; i++) {
            if (dp[i] === 0) continue;
            let total = 0;
            for (let j = i; j <= mx; j += i) total += cnt[j];
            dp[i] = (dp[i] * total) % MOD;
        }
    }

    let ans = 0;
    for (let i = 1; i <= mx; i++) {
        if (mu[i] !== 0) {
            ans = (ans + mu[i] * dp[i] + MOD) % MOD;
        }
    }
    return ans;
};
