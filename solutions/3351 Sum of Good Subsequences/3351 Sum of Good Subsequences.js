/**
 * @desc see:https://leetcode.com/problems/sum-of-good-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfGoodSubsequences(nums) {
    const mod = 10 ** 9 + 7;
    const mx = Math.max(...nums);
    const f = Array(mx + 1).fill(0);
    const g = Array(mx + 1).fill(0);
    for (const x of nums){
        f[x] += x;
        g[x] += 1;
        if (x > 0) {
            f[x] = (f[x] + f[x - 1] + g[x - 1] * x % mod) % mod;
            g[x] = (g[x] + g[x - 1]) % mod;
        }
        if (x + 1 <= mx) {
            f[x] = (f[x] + f[x + 1] + g[x + 1] * x % mod) % mod;
            g[x] = (g[x] + g[x + 1]) % mod;
        }
    }
    return f.reduce((acc, cur)=>(acc + cur) % mod, 0);
}
