/**
 * @desc see:https://leetcode.com/problems/paint-fence/description/
 */

function numWays(n, k) {
    const f = Array(n).fill(0);
    const g = Array(n).fill(0);
    f[0] = k;
    for(let i = 1; i < n; ++i){
        f[i] = (f[i - 1] + g[i - 1]) * (k - 1);
        g[i] = f[i - 1];
    }
    return f[n - 1] + g[n - 1];
}
