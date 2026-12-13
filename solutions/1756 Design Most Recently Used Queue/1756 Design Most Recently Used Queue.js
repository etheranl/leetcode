/**
 * @desc see:https://leetcode.com/problems/design-most-recently-used-queue/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Array(n + 1).fill(0);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] += v;
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= x & -x;
        }
        return s;
    }
}
class MRUQueue {
    q;
    tree;
    constructor(n){
        this.q = new Array(n + 1);
        for(let i = 1; i <= n; ++i){
            this.q[i] = i;
        }
        this.tree = new BinaryIndexedTree(n + 2010);
    }
    fetch(k) {
        let l = 1;
        let r = this.q.length;
        while(l < r){
            const mid = l + r >> 1;
            if (mid - this.tree.query(mid) >= k) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        const x = this.q[l];
        this.q.push(x);
        this.tree.update(l, 1);
        return x;
    }
}
