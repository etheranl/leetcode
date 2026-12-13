/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/description/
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
        let sum = 0;
        while(x > 0){
            sum += this.c[x];
            x -= x & -x;
        }
        return sum;
    }
}
/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function countRatioSubarrays(nums, a, b) {
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        s[i + 1] = s[i] + (nums[i] % 2 === 1 ? a : -b);
    }
    const st = [
        ...s
    ].sort((x, y)=>x - y);
    const uniq = [];
    for (const x of st){
        if (uniq.length === 0 || uniq[uniq.length - 1] !== x) {
            uniq.push(x);
        }
    }
    const bit = new BinaryIndexedTree(uniq.length + 1);
    let ans = 0;
    for (const v of s){
        const x = _sortedIndex(uniq, v) + 1;
        ans += bit.query(x);
        bit.update(x, 1);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
