/**
 * @desc see:https://leetcode.com/problems/maximum-points-activated-with-one-addition/description/
 */

class UnionFind {
    p = new Map();
    size = new Map();
    find(x) {
        if (!this.p.has(x)) {
            this.p.set(x, x);
            this.size.set(x, 1);
        }
        if (this.p.get(x) !== x) {
            this.p.set(x, this.find(this.p.get(x)));
        }
        return this.p.get(x);
    }
    union(a, b) {
        const pa = this.find(a);
        const pb = this.find(b);
        if (pa === pb) return false;
        const sa = this.size.get(pa);
        const sb = this.size.get(pb);
        if (sa > sb) {
            this.p.set(pb, pa);
            this.size.set(pa, sa + sb);
        } else {
            this.p.set(pa, pb);
            this.size.set(pb, sa + sb);
        }
        return true;
    }
}
/**
 * @param {number[][]} points
 * @return {number}
 */
function maxActivated(points) {
    const uf = new UnionFind();
    const m = 3e9;
    for (const [x, y] of points){
        uf.union(x, y + m);
    }
    const cnt = new Map();
    for (const [x] of points){
        const root = uf.find(x);
        cnt.set(root, (cnt.get(root) ?? 0) + 1);
    }
    let mx1 = 0, mx2 = 0;
    for (const x of cnt.values()){
        if (mx1 < x) {
            mx2 = mx1;
            mx1 = x;
        } else if (mx2 < x) {
            mx2 = x;
        }
    }
    return mx1 + mx2 + 1;
}
