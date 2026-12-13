/**
 * @desc see:https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/description/
 */

/**
 * @param {number[]} parent
 * @param {number[]} op
 * @param {number[]} score
 * @return {number}
 */
function maxScore(parent, op, score) {
    const n = parent.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; i++){
        g[parent[i]].push(i);
    }
    const dfs = (i)=>{
        if (g[i].length === 0) {
            return score[i];
        }
        let tot = score[i];
        let mn = Infinity;
        for (const j of g[i]){
            const t = dfs(j);
            mn = Math.min(mn, t);
            tot += t;
        }
        if (op[i] === 0) {
            return tot - Math.min(0, mn);
        }
        return tot - mn;
    };
    return dfs(0);
}
