/**
 * @desc see:https://leetcode.com/problems/all-paths-from-source-lead-to-destination/description/
 */

function leadsToDestination(n, edges, source, destination) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
    }
    if (g[destination].length > 0) {
        return false;
    }
    const st = Array(n).fill(0);
    const dfs = (i)=>{
        if (st[i] !== 0) {
            return st[i] === 2;
        }
        if (g[i].length === 0) {
            return i === destination;
        }
        st[i] = 1;
        for (const j of g[i]){
            if (!dfs(j)) {
                return false;
            }
        }
        st[i] = 2;
        return true;
    };
    return dfs(source);
}
