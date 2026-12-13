/**
 * @desc see:https://leetcode.com/problems/sum-in-a-matrix/description/
 */

/**
 * @param {number[][]} nums
 * @return {number}
 */
function matrixSum(nums) {
    for (const row of nums){
        row.sort((a, b)=>a - b);
    }
    let ans = 0;
    for(let j = 0; j < nums[0].length; ++j){
        let mx = 0;
        for (const row of nums){
            mx = Math.max(mx, row[j]);
        }
        ans += mx;
    }
    return ans;
}
