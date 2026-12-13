/**
 * @desc see:https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/description/
 */

/**
 * @param {string} num
 * @return {boolean}
 */
function digitCount(num) {
    const cnt = Array(10).fill(0);
    for (const c of num){
        ++cnt[+c];
    }
    for(let i = 0; i < num.length; ++i){
        if (cnt[i] !== +num[i]) {
            return false;
        }
    }
    return true;
}
