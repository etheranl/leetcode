/**
 * @desc see:https://leetcode.com/problems/the-number-of-beautiful-subsets/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function beautifulSubsets(nums, k) {
    let ans = -1;
    const cnt = new Array(1010).fill(0);
    const n = nums.length;
    const dfs = (i)=>{
        if (i >= n) {
            ++ans;
            return;
        }
        dfs(i + 1);
        const ok1 = nums[i] + k >= 1010 || cnt[nums[i] + k] === 0;
        const ok2 = nums[i] - k < 0 || cnt[nums[i] - k] === 0;
        if (ok1 && ok2) {
            ++cnt[nums[i]];
            dfs(i + 1);
            --cnt[nums[i]];
        }
    };
    dfs(0);
    return ans;
}
