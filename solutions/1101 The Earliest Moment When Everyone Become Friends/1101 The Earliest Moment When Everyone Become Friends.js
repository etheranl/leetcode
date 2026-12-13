/**
 * @desc see:https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/description/
 */

function earliestAcq(logs, n) {
    const p = Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    logs.sort((a, b)=>a[0] - b[0]);
    for (const [t, x, y] of logs){
        const rx = find(x);
        const ry = find(y);
        if (rx !== ry) {
            p[rx] = ry;
            if (--n === 1) {
                return t;
            }
        }
    }
    return -1;
}
