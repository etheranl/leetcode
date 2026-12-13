/**
 * @desc see:https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
function maximumScoreAfterOperations(edges, values) {
    const g = Array.from({
        length: values.length
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const dfs = (i, fa)=>{
        let [a, b] = [
            0,
            0
        ];
        let leaf = true;
        for (const j of g[i]){
            if (j !== fa) {
                const [aa, bb] = dfs(j, i);
                a += aa;
                b += bb;
                leaf = false;
            }
        }
        if (leaf) {
            return [
                values[i],
                0
            ];
        }
        return [
            values[i] + a,
            Math.max(values[i] + b, a)
        ];
    };
    return dfs(0, -1)[1];
}
