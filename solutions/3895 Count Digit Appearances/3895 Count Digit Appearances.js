/**
 * @desc see:https://leetcode.com/problems/count-digit-appearances/description/
 */

/**
 * @param {number[]} nums
 * @param {number} digit
 * @return {number}
 */
function countDigitOccurrences(nums, digit) {
    let ans = 0;
    for (let x of nums){
        for(; x; x = Math.floor(x / 10)){
            if (x % 10 === digit) {
                ++ans;
            }
        }
    }
    return ans;
}
