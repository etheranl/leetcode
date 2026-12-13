/**
 * @desc see:https://leetcode.com/problems/make-array-empty/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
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
/**
 * @param {number[]} nums
 * @return {number}
 */
function countOperationsToEmptyArray(nums) {
    const pos = new Map();
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        pos.set(nums[i], i);
    }
    nums.sort((a, b)=>a - b);
    const tree = new BinaryIndexedTree(n);
    let ans = pos.get(nums[0]) + 1;
    for(let k = 0; k < n - 1; ++k){
        const i = pos.get(nums[k]);
        const j = pos.get(nums[k + 1]);
        let d = j - i - (tree.query(j + 1) - tree.query(i + 1));
        if (i > j) {
            d += n - k;
        }
        ans += d;
        tree.update(i + 1, 1);
    }
    return ans;
}
