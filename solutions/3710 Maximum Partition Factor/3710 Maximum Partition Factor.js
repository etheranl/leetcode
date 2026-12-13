/**
 * @desc see:https://leetcode.com/problems/maximum-partition-factor/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPartitionFactor = function(points) {
    const n = points.length;
    if (n <= 2) return 0;

    const totalEdges = (n * (n - 1)) >> 1;
    const edges = new Float64Array(totalEdges);
    const n2 = n * n;
    let idx = 0;
    for (let u = 0; u < n; u++) {
        const xu = points[u][0], yu = points[u][1];
        for (let v = u + 1; v < n; v++) {
            const d = Math.abs(xu - points[v][0]) + Math.abs(yu - points[v][1]);
            edges[idx++] = d * n2 + u * n + v;
        }
    }
    edges.sort();

    const parent = new Int32Array(2 * n);
    const rank = new Int32Array(2 * n);
    for (let i = 0; i < 2 * n; i++) parent[i] = i;

    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    const unite = (x, y) => {
        x = find(x);
        y = find(y);
        if (x === y) return;
        if (rank[x] < rank[y]) {
            parent[x] = y;
        } else if (rank[x] > rank[y]) {
            parent[y] = x;
        } else {
            parent[y] = x;
            rank[x]++;
        }
    };

    for (let i = 0; i < totalEdges; i++) {
        const e = edges[i];
        const v = e % n;
        const tmp = (e - v) / n;
        const u = tmp % n;
        const d = (tmp - u) / n;
        if (find(u) === find(v)) return d;
        unite(u, v + n);
        unite(u + n, v);
    }
    return 0;
};
