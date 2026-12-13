/**
 * @desc see:https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function numberOfSteps(num) {
    let ans = 0;
    while(num){
        num = num & 1 ? num - 1 : num >>> 1;
        ans++;
    }
    return ans;
}
