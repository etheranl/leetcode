/**
 * @desc see:https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/description/
 */

/**
 * @param {number[]} salary
 * @return {number}
 */
function average(salary) {
    let max = -Infinity;
    let min = Infinity;
    let sum = 0;
    for (const v of salary){
        sum += v;
        max = Math.max(max, v);
        min = Math.min(min, v);
    }
    return (sum - max - min) / (salary.length - 2);
}
