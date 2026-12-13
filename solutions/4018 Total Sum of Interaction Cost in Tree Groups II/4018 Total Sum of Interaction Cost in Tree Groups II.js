/**
 * @desc see:https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/
 */

var interactionCosts = function(n, edges, group) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u].push(v);
        adj[v].push(u);
    }

    const total = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        total[group[i]]++;
    }

    const parent = new Int32Array(n);
    parent.fill(-1);
    const order = new Int32Array(n);
    const stk = [0];
    let ordLen = 0;
    while (stk.length > 0) {
        const u = stk.pop();
        order[ordLen++] = u;
        const p = parent[u];
        const neighbors = adj[u];
        for (let i = 0; i < neighbors.length; i++) {
            const v = neighbors[i];
            if (v === p) continue;
            parent[v] = u;
            stk.push(v);
        }
    }

    const cnt = new Array(n);
    const cnt2 = new Float64Array(n);
    let result = 0;
    for (let idx = ordLen - 1; idx >= 0; idx--) {
        const u = order[idx];
        const g0 = group[u];
        let mp = new Map();
        mp.set(g0, 1);
        let sum = total[g0] - 1;
        const p = parent[u];
        const neighbors = adj[u];
        for (let i = 0; i < neighbors.length; i++) {
            const v = neighbors[i];
            if (v === p) continue;
            let childMp = cnt[v];
            let childSum = cnt2[v];
            cnt[v] = null;
            if (mp.size < childMp.size) {
                const tmpMp = mp;
                mp = childMp;
                childMp = tmpMp;
                const tmpSum = sum;
                sum = childSum;
                childSum = tmpSum;
            }
            for (const [g, c] of childMp) {
                const cur = mp.get(g) || 0;
                const nxt = cur + c;
                const tot = total[g];
                sum += nxt * (tot - nxt) - cur * (tot - cur);
                mp.set(g, nxt);
            }
        }
        cnt[u] = mp;
        cnt2[u] = sum;
        result += sum;
    }
    return result;
};
