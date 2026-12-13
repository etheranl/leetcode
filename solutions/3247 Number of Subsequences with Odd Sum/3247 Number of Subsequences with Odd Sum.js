/**
 * @desc see:https://leetcode.com/problems/number-of-subsequences-with-odd-sum/description/
 */

function subsequenceCount(nums) {
    const mod = 1e9 + 7;
    let f = [
        0,
        0
    ];
    for (const x of nums){
        const g = [
            0,
            0
        ];
        if (x % 2 === 1) {
            g[0] = (f[0] + f[1]) % mod;
            g[1] = (f[0] + f[1] + 1) % mod;
        } else {
            g[0] = (f[0] + f[0] + 1) % mod;
            g[1] = (f[1] + f[1]) % mod;
        }
        f = g;
    }
    return f[1];
}
