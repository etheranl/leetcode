/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-k-big-indices/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Array(n + 1).fill(0);
    }
    update(x, delta) {
        while(x <= this.n){
            this.c[x] += delta;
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
function kBigIndices(nums, k) {
    const n = Math.max(...nums);
    const tree1 = new BinaryIndexedTree(n);
    const tree2 = new BinaryIndexedTree(n);
    for (const v of nums){
        tree2.update(v, 1);
    }
    let ans = 0;
    for (const v of nums){
        tree2.update(v, -1);
        if (tree1.query(v - 1) >= k && tree2.query(v - 1) >= k) {
            ans++;
        }
        tree1.update(v, 1);
    }
    return ans;
}
