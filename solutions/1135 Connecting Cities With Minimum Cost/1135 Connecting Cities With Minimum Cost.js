/**
 * @desc see:https://leetcode.com/problems/connecting-cities-with-minimum-cost/description/
 */

function minimumCost(n, connections) {
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    connections.sort((a, b)=>a[2] - b[2]);
    let ans = 0;
    for (const [x, y, cost] of connections){
        if (find(x - 1) === find(y - 1)) {
            continue;
        }
        p[find(x - 1)] = find(y - 1);
        ans += cost;
        if (--n === 1) {
            return ans;
        }
    }
    return -1;
}
