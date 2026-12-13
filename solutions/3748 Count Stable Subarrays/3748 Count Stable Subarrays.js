/**
 * @desc see:https://leetcode.com/problems/count-stable-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
function countStableSubarrays(nums, queries) {
    const n = nums.length;
    const seg = [];
    const s = [
        0
    ];
    let l = 0;
    for(let r = 0; r < n; r++){
        if (r === n - 1 || nums[r] > nums[r + 1]) {
            seg.push(l);
            const k = r - l + 1;
            s.push(s[s.length - 1] + k * (k + 1) / 2);
            l = r + 1;
        }
    }
    const ans = [];
    for (const [left, right] of queries){
        const i = _sortedIndex(seg, left + 1);
        const j = _sortedIndex(seg, right + 1) - 1;
        if (i > j) {
            const k = right - left + 1;
            ans.push(k * (k + 1) / 2);
        } else {
            const a = seg[i] - left;
            const b = right - seg[j] + 1;
            ans.push(a * (a + 1) / 2 + s[j] - s[i] + b * (b + 1) / 2);
        }
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
