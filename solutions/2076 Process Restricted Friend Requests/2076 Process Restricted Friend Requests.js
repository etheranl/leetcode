/**
 * @desc see:https://leetcode.com/problems/process-restricted-friend-requests/description/
 */

/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
function friendRequests(n, restrictions, requests) {
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    const ans = [];
    for (const [u, v] of requests){
        const pu = find(u);
        const pv = find(v);
        if (pu === pv) {
            ans.push(true);
        } else {
            let ok = true;
            for (const [x, y] of restrictions){
                const px = find(x);
                const py = find(y);
                if (px === pu && py === pv || px === pv && py === pu) {
                    ok = false;
                    break;
                }
            }
            ans.push(ok);
            if (ok) {
                p[pu] = pv;
            }
        }
    }
    return ans;
}
