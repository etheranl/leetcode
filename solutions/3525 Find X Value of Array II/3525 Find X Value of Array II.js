/**
 * @desc see:https://leetcode.com/problems/find-x-value-of-array-ii/description/
 */

class Node {
    l;
    r;
    prod;
    cnt;
    constructor(l, r, k){
        this.l = l;
        this.r = r;
        this.prod = 1;
        this.cnt = Array(k).fill(0);
    }
}
class SegmentTree {
    k;
    tr;
    constructor(nums, k){
        this.k = k;
        this.tr = Array(nums.length << 2);
        this.build(1, 1, nums.length, nums);
    }
    merge(a, b) {
        const c = new Node(0, 0, this.k);
        c.prod = a.prod * b.prod % this.k;
        c.cnt = a.cnt.slice();
        for(let r = 0; r < this.k; ++r){
            c.cnt[a.prod * r % this.k] += b.cnt[r];
        }
        return c;
    }
    pushup(u) {
        const p = this.merge(this.tr[u << 1], this.tr[u << 1 | 1]);
        this.tr[u].prod = p.prod;
        this.tr[u].cnt = p.cnt;
    }
    build(u, l, r, nums) {
        this.tr[u] = new Node(l, r, this.k);
        if (l === r) {
            const v = nums[l - 1] % this.k;
            this.tr[u].prod = v;
            this.tr[u].cnt[v] = 1;
            return;
        }
        const mid = l + r >> 1;
        this.build(u << 1, l, mid, nums);
        this.build(u << 1 | 1, mid + 1, r, nums);
        this.pushup(u);
    }
    modify(u, x, v) {
        if (this.tr[u].l === this.tr[u].r) {
            v %= this.k;
            this.tr[u].prod = v;
            this.tr[u].cnt.fill(0);
            this.tr[u].cnt[v] = 1;
            return;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        if (x <= mid) {
            this.modify(u << 1, x, v);
        } else {
            this.modify(u << 1 | 1, x, v);
        }
        this.pushup(u);
    }
    query(u, l, r) {
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            return this.tr[u];
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        if (r <= mid) {
            return this.query(u << 1, l, r);
        }
        if (l > mid) {
            return this.query(u << 1 | 1, l, r);
        }
        return this.merge(this.query(u << 1, l, r), this.query(u << 1 | 1, l, r));
    }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
function resultArray(nums, k, queries) {
    const n = nums.length;
    const tree = new SegmentTree(nums, k);
    const ans = [];
    for (const [idx, val, start, x] of queries){
        tree.modify(1, idx + 1, val);
        ans.push(tree.query(1, start + 1, n).cnt[x]);
    }
    return ans;
}
