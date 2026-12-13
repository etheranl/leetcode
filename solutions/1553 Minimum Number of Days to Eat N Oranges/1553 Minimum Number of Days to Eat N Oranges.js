/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minDays(n) {
    const f = {};
    const dfs = (n)=>{
        if (n < 2) {
            return n;
        }
        if (f[n] !== undefined) {
            return f[n];
        }
        f[n] = 1 + Math.min(n % 2 + dfs(n / 2 | 0), n % 3 + dfs(n / 3 | 0));
        return f[n];
    };
    return dfs(n);
}
