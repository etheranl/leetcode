/**
 * @desc see:https://leetcode.com/problems/minimum-cost-walk-in-weighted-graph/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array(n).fill(0).map((_, i)=>i);
        this.size = Array(n).fill(1);
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
    union(a, b) {
        const [pa, pb] = [
            this.find(a),
            this.find(b)
        ];
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
    getSize(x) {
        return this.size[this.find(x)];
    }
}
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} query
 * @return {number[]}
 */
function minimumCost(n, edges, query) {
    const uf = new UnionFind(n);
    const g = Array(n).fill(-1);
    for (const [u, v, _] of edges){
        uf.union(u, v);
    }
    for (const [u, _, w] of edges){
        const root = uf.find(u);
        g[root] &= w;
    }
    const f = (u, v)=>{
        if (u === v) {
            return 0;
        }
        const [a, b] = [
            uf.find(u),
            uf.find(v)
        ];
        return a === b ? g[a] : -1;
    };
    return query.map(([u, v])=>f(u, v));
}
