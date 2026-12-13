/**
 * @desc see:https://leetcode.com/problems/merge-adjacent-equal-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function mergeAdjacent(nums) {
    const stk = [];
    for (const x of nums){
        stk.push(x);
        while(stk.length > 1 && stk.at(-1) === stk.at(-2)){
            const a = stk.pop();
            const b = stk.pop();
            stk.push(a + b);
        }
    }
    return stk;
}
