/**
 * @desc see:https://leetcode.com/problems/missing-number-in-arithmetic-progression/description/
 */

function missingNumber(arr) {
    const x = (arr[0] + arr.at(-1)) * (arr.length + 1) >> 1;
    const y = arr.reduce((acc, cur)=>acc + cur, 0);
    return x - y;
}
