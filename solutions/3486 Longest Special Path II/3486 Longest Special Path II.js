/**
 * @desc see:https://leetcode.com/problems/longest-special-path-ii/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number[]}
 */
var longestSpecialPath = function(edges, nums) {
    const n = nums.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, l] of edges) {
        adj[u].push([v, l]);
        adj[v].push([u, l]);
    }
    let maxVal = 0;
    for (const v of nums) {
        if (v > maxVal) maxVal = v;
    }
    const lastDepth = new Int32Array(maxVal + 1).fill(-1);
    const prefix = new Int32Array(n);

    let maxLen = -1;
    let minNodes = Infinity;

    const stkU = [0];
    const stkP = [-1];
    const stkD = [0];
    const stkL0 = [-1];
    const stkL1 = [-1];
    const stkDist = [0];

    while (stkU.length > 0) {
        const u = stkU.pop();
        const p = stkP.pop();
        if (u < 0) {
            lastDepth[nums[~u]] = p;
            continue;
        }
        const d = stkD.pop();
        const l0 = stkL0.pop();
        const l1 = stkL1.pop();
        const dist = stkDist.pop();

        prefix[d] = dist;
        const val = nums[u];
        const prevD = lastDepth[val];
        lastDepth[val] = d;

        let nl0 = l0;
        let nl1 = l1;
        if (prevD > nl0) {
            nl1 = nl0;
            nl0 = prevD;
        } else if (prevD > nl1) {
            nl1 = prevD;
        }

        const len = dist - prefix[nl1 + 1];
        const nodes = d - nl1;
        if (len > maxLen || (len === maxLen && nodes < minNodes)) {
            maxLen = len;
            minNodes = nodes;
        }

        stkU.push(~u);
        stkP.push(prevD);

        for (const [v, w] of adj[u]) {
            if (v === p) continue;
            stkU.push(v);
            stkP.push(u);
            stkD.push(d + 1);
            stkL0.push(nl0);
            stkL1.push(nl1);
            stkDist.push(dist + w);
        }
    }
    return [maxLen, minNodes];
};
