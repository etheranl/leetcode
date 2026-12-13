/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/description/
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
            this.c[x] += v;
        }
    }
    query(x) {
        let s = 0;
        for(; x > 0; x -= x & -x){
            s += this.c[x];
        }
        return s;
    }
}
function subarraysWithMoreZerosThanOnes(nums) {
    const n = nums.length;
    const base = n + 1;
    const tree = new BinaryIndexedTree(n + base);
    tree.update(base, 1);
    const mod = 1e9 + 7;
    let ans = 0;
    let s = 0;
    for (const x of nums){
        s += x || -1;
        ans += tree.query(s - 1 + base);
        ans %= mod;
        tree.update(s + base, 1);
    }
    return ans;
}
