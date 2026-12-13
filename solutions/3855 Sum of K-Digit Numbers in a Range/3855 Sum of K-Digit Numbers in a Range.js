/**
 * @desc see:https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
function sumOfNumbers(l, r, k) {
    const mod = 1_000_000_007n;
    const n = BigInt(r - l + 1);
    const sum = BigInt(l + r) * n / 2n % mod;
    const part1 = qpow(n % mod, BigInt(k - 1), mod);
    const part2 = (qpow(10n, BigInt(k), mod) - 1n + mod) % mod;
    const inv9 = qpow(9n, mod - 2n, mod);
    let ans = sum;
    ans = ans * part1 % mod;
    ans = ans * part2 % mod;
    ans = ans * inv9 % mod;
    return Number(ans);
}
function qpow(a, n, mod) {
    a %= mod;
    let ans = 1n;
    while(n > 0n){
        if ((n & 1n) === 1n) {
            ans = ans * a % mod;
        }
        a = a * a % mod;
        n >>= 1n;
    }
    return ans;
}
