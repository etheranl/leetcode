/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-split-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minCost(nums, k) {
    const n = nums.length;
    const f = new Array(n).fill(0);
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i]) {
            return f[i];
        }
        const cnt = new Array(n).fill(0);
        let one = 0;
        let ans = 1 << 30;
        for(let j = i; j < n; ++j){
            const x = ++cnt[nums[j]];
            if (x == 1) {
                ++one;
            } else if (x == 2) {
                --one;
            }
            ans = Math.min(ans, k + j - i + 1 - one + dfs(j + 1));
        }
        f[i] = ans;
        return f[i];
    };
    return dfs(0);
}
