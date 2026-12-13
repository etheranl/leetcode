/**
 * @desc see:https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMaxSums = function(nums, k) {
    const MOD = 1000000007n;
    const n = nums.length;
    nums.sort((a, b) => a - b);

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

    const fact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) {
        fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    }
    const invFact = new Array(n + 1);
    invFact[n] = modPow(fact[n], MOD - 2n);
    for (let i = n; i >= 1; i--) {
        invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;
    }

    let result = 0n;
    let cnt = 1n;
    const km1 = k - 1;
    const invKm1 = invFact[km1];
    for (let i = 0; i < n; i++) {
        result = (result + BigInt(nums[i] + nums[n - 1 - i]) * cnt) % MOD;
        const c = i >= km1 ? (((fact[i] * invKm1) % MOD) * invFact[i - km1]) % MOD : 0n;
        cnt = (cnt * 2n - c + MOD) % MOD;
    }
    return Number(result);
};
