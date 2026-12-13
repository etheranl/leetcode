/**
 * @desc see:https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/description/
 */

function elementInNums(nums, queries) {
    const n = nums.length;
    const m = queries.length;
    const ans = Array(m).fill(-1);
    for(let j = 0; j < m; ++j){
        let [t, i] = queries[j];
        t %= 2 * n;
        if (t < n && i < n - t) {
            ans[j] = nums[i + t];
        } else if (t >= n && i < t - n) {
            ans[j] = nums[i];
        }
    }
    return ans;
}
