/**
 * @desc see:https://leetcode.com/problems/manhattan-distances-of-all-arrangements-of-pieces/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var distanceSum = function(m, n, k) {
    const MOD = 1000000007n;

    const modPow = (base, exp) => {
        let res = 1n;
        base %= MOD;
        while (exp > 0n) {
            if (exp & 1n) res = (res * base) % MOD;
            base = (base * base) % MOD;
            exp >>= 1n;
        }
        return res;
    };

    const nCr = (N, R) => {
        if (R > N - R) R = N - R;
        let num = 1n;
        let den = 1n;
        for (let i = 1; i <= R; i++) {
            num = (num * BigInt(N - R + i)) % MOD;
            den = (den * BigInt(i)) % MOD;
        }
        return (num * modPow(den, MOD - 2n)) % MOD;
    };

    const pairDist = (x) => (x * (x - 1n) * (x + 1n)) / 6n;

    const bm = BigInt(m);
    const bn = BigInt(n);
    const sumDist = (pairDist(bn) * bm * bm + pairDist(bm) * bn * bn) % MOD;
    return Number((sumDist * nCr(m * n - 2, k - 2)) % MOD);
};
