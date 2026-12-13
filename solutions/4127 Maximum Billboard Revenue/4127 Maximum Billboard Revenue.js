/**
 * @desc see:https://leetcode.com/problems/maximum-billboard-revenue/description/
 */

/**
 * @param {number[]} positions
 * @param {number[]} revenue
 * @param {number} gap
 * @param {number} boost
 * @return {number}
 */
function maxRevenue(positions, revenue, gap, boost) {
    const n = positions.length;
    const left = new Array(n + 1).fill(0);
    const right = new Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        const k = _sortedIndex(positions, positions[i] - gap + 1);
        left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
    }
    for(let i = n - 1; i >= 0; i--){
        const k = _sortedIndex(positions, positions[i] + gap);
        right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
    }
    let ans = left[n];
    for(let i = 0; i < n; i++){
        const l = _sortedIndex(positions, positions[i] - gap * 2 + 1);
        const r = _sortedIndex(positions, positions[i] + gap * 2);
        ans = Math.max(ans, left[l] + boost * revenue[i] + right[r]);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
