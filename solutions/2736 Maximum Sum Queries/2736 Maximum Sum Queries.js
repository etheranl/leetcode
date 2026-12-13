/**
 * @desc see:https://leetcode.com/problems/maximum-sum-queries/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(-1);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] = Math.max(this.c[x], v);
            x += x & -x;
        }
    }
    query(x) {
        let mx = -1;
        while(x > 0){
            mx = Math.max(mx, this.c[x]);
            x -= x & -x;
        }
        return mx;
    }
}
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
function maximumSumQueries(nums1, nums2, queries) {
    const n = nums1.length;
    const m = queries.length;
    const nums = [];
    for(let i = 0; i < n; ++i){
        nums.push([
            nums1[i],
            nums2[i]
        ]);
    }
    nums.sort((a, b)=>b[0] - a[0]);
    nums2.sort((a, b)=>a - b);
    const idx = Array(m).fill(0).map((_, i)=>i);
    idx.sort((i, j)=>queries[j][0] - queries[i][0]);
    const ans = Array(m).fill(0);
    let j = 0;
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (nums2[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const tree = new BinaryIndexedTree(n);
    for (const i of idx){
        const [x, y] = queries[i];
        for(; j < n && nums[j][0] >= x; ++j){
            const k = n - search(nums[j][1]);
            tree.update(k, nums[j][0] + nums[j][1]);
        }
        const k = n - search(y);
        ans[i] = tree.query(k);
    }
    return ans;
}
