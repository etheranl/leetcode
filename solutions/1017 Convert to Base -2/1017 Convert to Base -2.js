/**
 * @desc see:https://leetcode.com/problems/convert-to-base-2/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
function baseNeg2(n) {
    if (n === 0) {
        return '0';
    }
    let k = 1;
    const ans = [];
    while(n){
        if (n % 2) {
            ans.push('1');
            n -= k;
        } else {
            ans.push('0');
        }
        k *= -1;
        n /= 2;
    }
    return ans.reverse().join('');
}
