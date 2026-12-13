/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/description/
 */

function minOperations(nums) {
    const g = [];
    for (const x of nums){
        let [l, r] = [
            0,
            g.length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (g[mid] < x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if (l === g.length) {
            g.push(x);
        } else {
            g[l] = x;
        }
    }
    return g.length;
}
