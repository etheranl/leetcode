/**
 * @desc see:https://leetcode.com/problems/stamping-the-sequence/description/
 */

/**
 * @param {string} stamp
 * @param {string} target
 * @return {number[]}
 */
function movesToStamp(stamp, target) {
    const m = stamp.length;
    const n = target.length;
    const indeg = Array(n - m + 1).fill(m);
    const g = Array.from({
        length: n
    }, ()=>[]);
    const q = [];
    for(let i = 0; i < n - m + 1; ++i){
        for(let j = 0; j < m; ++j){
            if (target[i + j] === stamp[j]) {
                if (--indeg[i] === 0) {
                    q.push(i);
                }
            } else {
                g[i + j].push(i);
            }
        }
    }
    const ans = [];
    const vis = Array(n).fill(false);
    while(q.length){
        const i = q.shift();
        ans.push(i);
        for(let j = 0; j < m; ++j){
            if (!vis[i + j]) {
                vis[i + j] = true;
                for (const k of g[i + j]){
                    if (--indeg[k] === 0) {
                        q.push(k);
                    }
                }
            }
        }
    }
    if (!vis.every((v)=>v)) {
        return [];
    }
    ans.reverse();
    return ans;
}
