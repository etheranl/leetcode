/**
 * @desc see:https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/description/
 */

class BIT {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Int32Array(n + 1);
    }
    update(x, delta) {
        for(; x <= this.n; x += x & -x)this.c[x] += delta;
    }
    query(x) {
        let s = 0;
        for(; x > 0; x -= x & -x)s += this.c[x];
        return s;
    }
}
function countSmallerOppositeParity(nums) {
    const n = nums.length;
    const sorted = _sortedUniq(_sortBy(nums));
    const m = sorted.length;
    const bits = [
        new BIT(m),
        new BIT(m)
    ];
    const ans = new Array(n);
    for(let i = n - 1; i >= 0; i--){
        const rank = _sortedIndex(sorted, nums[i]) + 1;
        ans[i] = bits[nums[i] & 1 ^ 1].query(rank - 1);
        bits[nums[i] & 1].update(rank, 1);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
function _sortBy(a, fn) { return a.slice().sort((x, y) => { const vx = fn ? fn(x) : x, vy = fn ? fn(y) : y; return vx < vy ? -1 : vx > vy ? 1 : 0; }); }
function _sortedUniq(a) { return a.filter((v, i) => i === 0 || v !== a[i - 1]); }
