/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-distant-sums/description/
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
 * @param {number} goal
 * @param {number} k
 * @return {number}
 */
function distantSubarrays(nums, goal, k) {
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        s[i + 1] = s[i] + nums[i];
    }
    const st = [
        ...s
    ].sort((a, b)=>a - b);
    let ans = n * (n + 1) / 2;
    const bit = new BinaryIndexedTree(st.length + 1);
    for (const v of s){
        const a = v - goal - k + 1;
        const b = v - goal + k - 1;
        const l = _sortedIndex(st, a) + 1;
        const r = _sortedIndex(st, b + 1);
        if (l <= r) {
            ans -= bit.query(r) - bit.query(l - 1);
        }
        bit.update(_sortedIndex(st, v) + 1, 1);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
