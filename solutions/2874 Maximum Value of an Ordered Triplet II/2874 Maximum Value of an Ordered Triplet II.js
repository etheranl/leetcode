/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumTripletValue(nums) {
    let [ans, mx, mxDiff] = [
        0,
        0,
        0
    ];
    for (const x of nums){
        ans = Math.max(ans, mxDiff * x);
        mxDiff = Math.max(mxDiff, mx - x);
        mx = Math.max(mx, x);
    }
    return ans;
}
