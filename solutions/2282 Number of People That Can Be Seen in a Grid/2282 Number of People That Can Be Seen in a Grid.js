/**
 * @desc see:https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/description/
 */

function seePeople(heights) {
    const f = (nums)=>{
        const n = nums.length;
        const ans = new Array(n).fill(0);
        const stk = [];
        for(let i = n - 1; ~i; --i){
            while(stk.length && stk.at(-1) < nums[i]){
                stk.pop();
                ++ans[i];
            }
            if (stk.length) {
                ++ans[i];
            }
            while(stk.length && stk.at(-1) === nums[i]){
                stk.pop();
            }
            stk.push(nums[i]);
        }
        return ans;
    };
    const ans = [];
    for (const row of heights){
        ans.push(f(row));
    }
    const n = heights[0].length;
    for(let j = 0; j < n; ++j){
        const col = [];
        for (const row of heights){
            col.push(row[j]);
        }
        const add = f(col);
        for(let i = 0; i < ans.length; ++i){
            ans[i][j] += add[i];
        }
    }
    return ans;
}
