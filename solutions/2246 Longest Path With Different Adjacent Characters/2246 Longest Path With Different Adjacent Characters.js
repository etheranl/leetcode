/**
 * @desc see:https://leetcode.com/problems/longest-path-with-different-adjacent-characters/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
function longestPath(parent, s) {
    const n = parent.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; ++i){
        g[parent[i]].push(i);
    }
    let ans = 0;
    const dfs = (i)=>{
        let mx = 0;
        for (const j of g[i]){
            const x = dfs(j) + 1;
            if (s[i] !== s[j]) {
                ans = Math.max(ans, mx + x);
                mx = Math.max(mx, x);
            }
        }
        return mx;
    };
    dfs(0);
    return ans + 1;
}
