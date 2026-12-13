/**
 * @desc see:https://leetcode.com/problems/number-of-visible-people-in-a-queue/description/
 */

/**
 * @param {number[]} heights
 * @return {number[]}
 */
function canSeePersonsCount(heights) {
    const n = heights.length;
    const ans = new Array(n).fill(0);
    const stk = [];
    for(let i = n - 1; ~i; --i){
        while(stk.length && stk.at(-1) < heights[i]){
            ++ans[i];
            stk.pop();
        }
        if (stk.length) {
            ++ans[i];
        }
        stk.push(heights[i]);
    }
    return ans;
}
