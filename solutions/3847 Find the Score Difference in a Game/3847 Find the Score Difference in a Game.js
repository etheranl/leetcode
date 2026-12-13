/**
 * @desc see:https://leetcode.com/problems/find-the-score-difference-in-a-game/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function scoreDifference(nums) {
    let ans = 0;
    let k = 1;
    nums.forEach((x, i)=>{
        if (x % 2 !== 0) {
            k = -k;
        }
        if (i % 6 === 5) {
            k = -k;
        }
        ans += k * x;
    });
    return ans;
}
