/**
 * @desc see:https://leetcode.com/problems/remove-methods-from-project/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} invocations
 * @return {number[]}
 */
function remainingMethods(n, k, invocations) {
    const suspicious = Array(n).fill(false);
    const vis = Array(n).fill(false);
    const f = Array.from({
        length: n
    }, ()=>[]);
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of invocations){
        f[a].push(b);
        f[b].push(a);
        g[a].push(b);
    }
    const dfs = (i)=>{
        suspicious[i] = true;
        for (const j of g[i]){
            if (!suspicious[j]) {
                dfs(j);
            }
        }
    };
    dfs(k);
    const dfs2 = (i)=>{
        vis[i] = true;
        for (const j of f[i]){
            if (!vis[j]) {
                suspicious[j] = false;
                dfs2(j);
            }
        }
    };
    for(let i = 0; i < n; i++){
        if (!suspicious[i] && !vis[i]) {
            dfs2(i);
        }
    }
    return Array.from({
        length: n
    }, (_, i)=>i).filter((i)=>!suspicious[i]);
}
