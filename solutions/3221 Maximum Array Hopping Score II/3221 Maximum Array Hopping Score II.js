/**
 * @desc see:https://leetcode.com/problems/maximum-array-hopping-score-ii/description/
 */

function maxScore(nums) {
    const stk = [];
    for(let i = 0; i < nums.length; ++i){
        while(stk.length && nums[stk.at(-1)] <= nums[i]){
            stk.pop();
        }
        stk.push(i);
    }
    let ans = 0;
    let i = 0;
    for (const j of stk){
        ans += (j - i) * nums[j];
        i = j;
    }
    return ans;
}
