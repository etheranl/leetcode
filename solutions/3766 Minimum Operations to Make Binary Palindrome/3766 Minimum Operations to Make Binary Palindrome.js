/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/description/
 */

const p = (()=>{
    const res = [];
    const N = 1 << 14;
    for(let i = 0; i < N; i++){
        const s = i.toString(2);
        if (s === s.split('').reverse().join('')) {
            res.push(i);
        }
    }
    return res;
})();
/**
 * @param {number[]} nums
 * @return {number[]}
 */
function minOperations(nums) {
    const ans = Array(nums.length).fill(Number.MAX_SAFE_INTEGER);
    for(let k = 0; k < nums.length; k++){
        const x = nums[k];
        const i = _sortedIndex(p, x);
        if (i < p.length) {
            ans[k] = p[i] - x;
        }
        if (i >= 1) {
            ans[k] = Math.min(ans[k], x - p[i - 1]);
        }
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
