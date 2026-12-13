/**
 * @desc see:https://leetcode.com/problems/graph-connectivity-with-threshold/description/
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
}
/**
 * @param {number} n
 * @param {number} threshold
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function areConnected(n, threshold, queries) {
    const uf = new UnionFind(n + 1);
    for(let a = threshold + 1; a <= n; ++a){
        for(let b = a * 2; b <= n; b += a){
            uf.union(a, b);
        }
    }
    return queries.map(([a, b])=>uf.find(a) === uf.find(b));
}
