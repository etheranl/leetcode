/**
 * @desc see:https://leetcode.com/problems/left-and-right-sum-differences/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function leftRightDifference(nums) {
    let [l, r] = [
        0,
        nums.reduce((a, b)=>a + b, 0)
    ];
    const ans = [];
    for (const x of nums){
        r -= x;
        ans.push(Math.abs(l - r));
        l += x;
    }
    return ans;
}
