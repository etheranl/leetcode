/**
 * @desc see:https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/
 */

function minOperations(initial, target) {
    const m = initial.length;
    const n = target.length;
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    let mx = 0;
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            if (initial[i - 1] === target[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
                mx = Math.max(mx, f[i][j]);
            }
        }
    }
    return m + n - 2 * mx;
}
