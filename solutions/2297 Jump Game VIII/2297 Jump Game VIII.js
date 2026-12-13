/**
 * @desc see:https://leetcode.com/problems/jump-game-viii/description/
 */

function minCost(nums, costs) {
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const stk = [];
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk[stk.length - 1]] < nums[i]){
            stk.pop();
        }
        if (stk.length) {
            g[i].push(stk[stk.length - 1]);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk[stk.length - 1]] >= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            g[i].push(stk[stk.length - 1]);
        }
        stk.push(i);
    }
    const f = Array.from({
        length: n
    }, ()=>Infinity);
    f[0] = 0;
    for(let i = 0; i < n; ++i){
        for (const j of g[i]){
            f[j] = Math.min(f[j], f[i] + costs[j]);
        }
    }
    return f[n - 1];
}
