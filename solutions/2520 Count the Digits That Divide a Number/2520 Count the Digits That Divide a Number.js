/**
 * @desc see:https://leetcode.com/problems/count-the-digits-that-divide-a-number/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function countDigits(num) {
    let ans = 0;
    for(let x = num; x; x = x / 10 | 0){
        if (num % (x % 10) === 0) {
            ++ans;
        }
    }
    return ans;
}
