/**
 * @desc see:https://leetcode.com/problems/find-the-minimum-cost-array-permutation/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findPermutation(nums) {
    const n = nums.length;
    const ans = [];
    const f = Array.from({
        length: 1 << n
    }, ()=>Array(n).fill(-1));
    const dfs = (mask, pre)=>{
        if (mask === (1 << n) - 1) {
            return Math.abs(pre - nums[0]);
        }
        if (f[mask][pre] !== -1) {
            return f[mask][pre];
        }
        let res = Infinity;
        for(let cur = 1; cur < n; ++cur){
            if (mask >> cur & 1 ^ 1) {
                res = Math.min(res, Math.abs(pre - nums[cur]) + dfs(mask | 1 << cur, cur));
            }
        }
        return f[mask][pre] = res;
    };
    const g = (mask, pre)=>{
        ans.push(pre);
        if (mask === (1 << n) - 1) {
            return;
        }
        const res = dfs(mask, pre);
        for(let cur = 1; cur < n; ++cur){
            if (mask >> cur & 1 ^ 1) {
                if (Math.abs(pre - nums[cur]) + dfs(mask | 1 << cur, cur) === res) {
                    g(mask | 1 << cur, cur);
                    break;
                }
            }
        }
    };
    g(1, 0);
    return ans;
}
