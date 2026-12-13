/**
 * @desc see:https://leetcode.com/problems/possible-bipartition/description/
 */

/**
 * @param {number} n
 * @param {number[][]} dislikes
 * @return {boolean}
 */
function possibleBipartition(n, dislikes) {
    const color = new Array(n + 1).fill(0);
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    const dfs = (i, v)=>{
        color[i] = v;
        for (const j of g[i]){
            if (color[j] === color[i] || color[j] === 0 && dfs(j, 3 ^ v)) {
                return true;
            }
        }
        return false;
    };
    for (const [a, b] of dislikes){
        g[a].push(b);
        g[b].push(a);
    }
    for(let i = 1; i <= n; i++){
        if (color[i] === 0 && dfs(i, 1)) {
            return false;
        }
    }
    return true;
}
