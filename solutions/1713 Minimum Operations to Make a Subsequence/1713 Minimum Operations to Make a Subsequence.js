/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, v) {
        for(; x <= this.n; x += x & -x){
            this.c[x] = Math.max(this.c[x], v);
        }
    }
    query(x) {
        let ans = 0;
        for(; x > 0; x -= x & -x){
            ans = Math.max(ans, this.c[x]);
        }
        return ans;
    }
}
/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {number}
 */
function minOperations(target, arr) {
    const m = target.length;
    const d = new Map();
    target.forEach((x, i)=>d.set(x, i + 1));
    const nums = [];
    arr.forEach((x)=>{
        if (d.has(x)) {
            nums.push(d.get(x));
        }
    });
    const tree = new BinaryIndexedTree(m);
    let ans = 0;
    nums.forEach((x)=>{
        const v = tree.query(x - 1) + 1;
        ans = Math.max(ans, v);
        tree.update(x, v);
    });
    return m - ans;
}
