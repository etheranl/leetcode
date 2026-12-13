/**
 * @desc see:https://leetcode.com/problems/count-shadow-pairs-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var shadowPairs = function(nums) {
    let result = 0;
    const stkVal = [];
    const stkCnt = [];
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        while (stkVal.length > 0 && stkVal[stkVal.length - 1] > x) {
            stkVal.pop();
            total -= stkCnt.pop();
        }
        if (stkVal.length > 0 && stkVal[stkVal.length - 1] === x) {
            result += total - stkCnt[stkCnt.length - 1];
            stkCnt[stkCnt.length - 1]++;
        } else {
            result += total;
            stkVal.push(x);
            stkCnt.push(1);
        }
        total++;
    }
    return result;
};
