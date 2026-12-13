/**
 * @desc see:https://leetcode.com/problems/remove-trailing-zeros-from-a-string/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
function removeTrailingZeros(num) {
    let i = num.length - 1;
    while(num[i] === '0'){
        --i;
    }
    return num.substring(0, i + 1);
}
