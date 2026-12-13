/**
 * @desc see:https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/description/
 */

class BinaryIndexedTree {
    n;
    c;
    inf = 1 << 30;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(this.inf);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] = Math.min(this.c[x], v);
            x += x & -x;
        }
    }
    query(x) {
        let mi = this.inf;
        while(x > 0){
            mi = Math.min(mi, this.c[x]);
            x -= x & -x;
        }
        return mi === this.inf ? -1 : mi;
    }
}
/**
 * @param {number[]} heights
 * @param {number[][]} queries
 * @return {number[]}
 */
function leftmostBuildingQueries(heights, queries) {
    const n = heights.length;
    const m = queries.length;
    for (const q of queries){
        if (q[0] > q[1]) {
            [q[0], q[1]] = [
                q[1],
                q[0]
            ];
        }
    }
    const idx = Array(m).fill(0).map((_, i)=>i);
    idx.sort((i, j)=>queries[j][1] - queries[i][1]);
    const tree = new BinaryIndexedTree(n);
    const ans = Array(m).fill(-1);
    const s = [
        ...heights
    ];
    s.sort((a, b)=>a - b);
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (s[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    let j = n - 1;
    for (const i of idx){
        const [l, r] = queries[i];
        while(j > r){
            const k = n - search(heights[j]) + 1;
            tree.update(k, j);
            --j;
        }
        if (l === r || heights[l] < heights[r]) {
            ans[i] = r;
        } else {
            const k = n - search(heights[l]);
            ans[i] = tree.query(k);
        }
    }
    return ans;
}
