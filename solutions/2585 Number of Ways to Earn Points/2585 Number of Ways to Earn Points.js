/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-earn-points/description/
 */

/**
 * @param {number} target
 * @param {number[][]} types
 * @return {number}
 */
function waysToReachTarget(target, types) {
    const n = types.length;
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(target + 1).fill(0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        const [count, marks] = types[i - 1];
        for(let j = 0; j <= target; ++j){
            for(let k = 0; k <= count; ++k){
                if (j >= k * marks) {
                    f[i][j] = (f[i][j] + f[i - 1][j - k * marks]) % mod;
                }
            }
        }
    }
    return f[n][target];
}
