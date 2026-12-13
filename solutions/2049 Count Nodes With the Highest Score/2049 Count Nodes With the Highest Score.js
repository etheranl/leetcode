/**
 * @desc see:https://leetcode.com/problems/count-nodes-with-the-highest-score/description/
 */

/**
 * @param {number[]} parents
 * @return {number}
 */
function countHighestScoreNodes(parents) {
    const n = parents.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; i++){
        g[parents[i]].push(i);
    }
    let [ans, mx] = [
        0,
        0
    ];
    const dfs = (i, fa)=>{
        let [cnt, score] = [
            1,
            1
        ];
        for (const j of g[i]){
            if (j !== fa) {
                const t = dfs(j, i);
                cnt += t;
                score *= t;
            }
        }
        if (n - cnt) {
            score *= n - cnt;
        }
        if (mx < score) {
            mx = score;
            ans = 1;
        } else if (mx === score) {
            ans++;
        }
        return cnt;
    };
    dfs(0, -1);
    return ans;
}
