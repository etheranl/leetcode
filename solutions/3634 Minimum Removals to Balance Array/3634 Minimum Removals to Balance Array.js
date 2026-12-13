/**
 * @desc see:https://leetcode.com/problems/minimum-removals-to-balance-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minRemoval(nums, k) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let cnt = 0;
    for(let i = 0; i < n; ++i){
        let j = n;
        if (nums[i] * k <= nums[n - 1]) {
            const target = nums[i] * k + 1;
            j = _sortedIndexBy(nums, target, (x)=>x);
        }
        cnt = Math.max(cnt, j - i);
    }
    return n - cnt;
}

function _sortedIndexBy(a, x, fn) { const t = fn(x); let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (fn(a[m]) < t) l = m + 1; else r = m; } return l; }
