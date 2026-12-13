/**
 * @desc see:https://leetcode.com/problems/parallel-courses/description/
 */

function minimumSemesters(n, relations) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    const indeg = new Array(n).fill(0);
    for (const [prev, nxt] of relations){
        g[prev - 1].push(nxt - 1);
        indeg[nxt - 1]++;
    }
    const q = [];
    for(let i = 0; i < n; ++i){
        if (indeg[i] === 0) {
            q.push(i);
        }
    }
    let ans = 0;
    while(q.length){
        ++ans;
        for(let k = q.length; k; --k){
            const i = q.shift();
            --n;
            for (const j of g[i]){
                if (--indeg[j] === 0) {
                    q.push(j);
                }
            }
        }
    }
    return n === 0 ? ans : -1;
}
