/**
 * @desc see:https://leetcode.com/problems/cracking-the-safe/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
function crackSafe(n, k) {
    function dfs(u) {
        for(let x = 0; x < k; x++){
            const e = u * 10 + x;
            if (!vis.has(e)) {
                vis.add(e);
                const v = e % mod;
                dfs(v);
                ans.push(x.toString());
            }
        }
    }
    const mod = Math.pow(10, n - 1);
    const vis = new Set();
    const ans = [];
    dfs(0);
    ans.push('0'.repeat(n - 1));
    return ans.join('');
}
