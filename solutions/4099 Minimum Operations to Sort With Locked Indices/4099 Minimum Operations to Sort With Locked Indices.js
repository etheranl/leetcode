/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/description/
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
/**
 * @param {number[]} nums
 * @param {number[]} locked
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, locked, k) {
    const n = nums.length;
    const bit = new BinaryIndexedTree(n);
    let inv = 0;
    for(let i = n - 1; i >= 0; --i){
        inv += bit.query(nums[i] - 1);
        bit.update(nums[i], 1);
    }
    let [cnt, mx, j] = [
        0,
        0,
        0
    ];
    for(let i = 0; i < n; ++i){
        mx = Math.max(mx, nums[i]);
        if (mx === i + 1) {
            if (i > j) {
                for(let p = j; p <= i; ++p){
                    cnt += locked[p];
                }
            }
            j = i + 1;
        }
    }
    return cnt > k ? -1 : cnt + inv;
}
