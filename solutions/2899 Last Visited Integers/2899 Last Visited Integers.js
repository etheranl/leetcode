/**
 * @desc see:https://leetcode.com/problems/last-visited-integers/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function lastVisitedIntegers(nums) {
    const seen = [];
    const ans = [];
    let k = 0;
    for (const x of nums){
        if (x === -1) {
            if (++k > seen.length) {
                ans.push(-1);
            } else {
                ans.push(seen.at(-k));
            }
        } else {
            k = 0;
            seen.push(x);
        }
    }
    return ans;
}
