/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function numberOfSubarrays(nums) {
    const stk = [];
    let ans = 0;
    for (const x of nums){
        while(stk.length > 0 && stk.at(-1)[0] < x){
            stk.pop();
        }
        if (stk.length === 0 || stk.at(-1)[0] > x) {
            stk.push([
                x,
                1
            ]);
        } else {
            stk.at(-1)[1]++;
        }
        ans += stk.at(-1)[1];
    }
    return ans;
}
