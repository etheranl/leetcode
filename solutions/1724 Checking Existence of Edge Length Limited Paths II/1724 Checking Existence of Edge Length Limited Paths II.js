/**
 * @desc see:https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/description/
 */

class PersistentUnionFind {
    rank;
    parent;
    version;
    constructor(n){
        this.rank = Array(n).fill(0);
        this.parent = Array.from({
            length: n
        }, (_, i)=>i);
        this.version = Array(n).fill(Infinity);
    }
    find(x, t) {
        if (this.parent[x] === x || this.version[x] >= t) {
            return x;
        }
        return this.find(this.parent[x], t);
    }
    union(a, b, t) {
        const pa = this.find(a, Infinity);
        const pb = this.find(b, Infinity);
        if (pa === pb) {
            return false;
        }
        if (this.rank[pa] > this.rank[pb]) {
            this.version[pb] = t;
            this.parent[pb] = pa;
        } else {
            this.version[pa] = t;
            this.parent[pa] = pb;
            if (this.rank[pa] === this.rank[pb]) {
                this.rank[pb]++;
            }
        }
        return true;
    }
}
class DistanceLimitedPathsExist {
    puf;
    constructor(n, edgeList){
        this.puf = new PersistentUnionFind(n);
        edgeList.sort((a, b)=>a[2] - b[2]);
        for (const [u, v, dis] of edgeList){
            this.puf.union(u, v, dis);
        }
    }
    query(p, q, limit) {
        return this.puf.find(p, limit) === this.puf.find(q, limit);
    }
}
