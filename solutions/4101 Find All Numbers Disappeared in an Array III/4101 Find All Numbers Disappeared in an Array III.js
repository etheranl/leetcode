/**
 * @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/description/
 */

function findDisappearedNumbers(nums, lower, upper) {
    nums.sort((a, b)=>a - b);
    const l = _sortedIndex(nums, lower);
    const r = _sortedIndex(nums, upper + 1);
    const ans = [];
    let pre = lower;
    for(let i = l; i < r; i++){
        const cur = nums[i];
        if (pre < cur) {
            ans.push([
                pre,
                cur - 1
            ]);
        }
        pre = cur + 1;
    }
    if (pre <= upper) {
        ans.push([
            pre,
            upper
        ]);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
