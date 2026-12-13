/**
 * @desc see:https://leetcode.com/problems/minimum-increment-to-make-array-unique/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minIncrementForUnique(nums) {
    nums.sort((a, b)=>a - b);
    let [ans, y] = [
        0,
        -1
    ];
    for (const x of nums){
        y = Math.max(y + 1, x);
        ans += y - x;
    }
    return ans;
}
