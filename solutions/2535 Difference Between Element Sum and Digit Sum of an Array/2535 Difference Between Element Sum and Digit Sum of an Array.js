/**
 * @desc see:https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function differenceOfSum(nums) {
    let [x, y] = [
        0,
        0
    ];
    for (let v of nums){
        x += v;
        for(; v; v = Math.floor(v / 10)){
            y += v % 10;
        }
    }
    return x - y;
}
