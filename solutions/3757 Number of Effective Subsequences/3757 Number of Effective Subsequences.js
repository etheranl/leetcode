/**
 * @desc see:https://leetcode.com/problems/number-of-effective-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countEffective = function(nums) {
    const MOD = 1000000007;
    const n = nums.length;
    let total = 0;
    for (let i = 0; i < n; i++) total |= nums[i];

    const bits = [];
    for (let i = 0; (1 << i) <= total; i++) {
        if (total & (1 << i)) bits.push(i);
    }
    const B = bits.length;
    const M = 1 << B;
    const dp = new Int32Array(M);
    for (let i = 0; i < n; i++) {
        const x = nums[i];
        let mask = 0;
        for (let j = 0; j < B; j++) {
            if (x & (1 << bits[j])) mask |= 1 << j;
        }
        dp[mask]++;
    }

    for (let i = 0; i < B; i++) {
        const bit = 1 << i;
        for (let mask = bit; mask < M; mask = (mask + 1) | bit) {
            dp[mask] += dp[mask ^ bit];
        }
    }

    const pow2 = new Int32Array(n + 1);
    pow2[0] = 1;
    for (let i = 0; i < n; i++) {
        let v = pow2[i] * 2;
        if (v >= MOD) v -= MOD;
        pow2[i + 1] = v;
    }

    const parity = new Uint8Array(M);
    const full = M - 1;
    let ans = 0;
    for (let mask = 1; mask < M; mask++) {
        const p = parity[mask >> 1] ^ (mask & 1);
        parity[mask] = p;
        const v = pow2[dp[full ^ mask]];
        if (p) {
            ans += v;
            if (ans >= MOD) ans -= MOD;
        } else {
            ans -= v;
            if (ans < 0) ans += MOD;
        }
    }
    return ans;
};
