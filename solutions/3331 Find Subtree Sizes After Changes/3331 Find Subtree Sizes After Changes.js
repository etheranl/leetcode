/**
 * @desc see:https://leetcode.com/problems/find-subtree-sizes-after-changes/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number[]}
 */
function findSubtreeSizes(parent, s) {
    const n = parent.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const d = Array.from({
        length: 26
    }, ()=>[]);
    for(let i = 1; i < n; ++i){
        g[parent[i]].push(i);
    }
    const ans = Array(n).fill(1);
    const dfs = (i, fa)=>{
        const idx = s.charCodeAt(i) - 97;
        d[idx].push(i);
        for (const j of g[i]){
            dfs(j, i);
        }
        const k = d[idx].length > 1 ? d[idx].at(-2) : fa;
        if (k >= 0) {
            ans[k] += ans[i];
        }
        d[idx].pop();
    };
    dfs(0, -1);
    return ans;
}
