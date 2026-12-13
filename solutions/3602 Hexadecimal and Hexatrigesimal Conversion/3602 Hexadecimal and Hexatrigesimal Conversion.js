/**
 * @desc see:https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
function concatHex36(n) {
    function f(x, k) {
        const digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let res = '';
        while(x > 0){
            const v = x % k;
            res = digits[v] + res;
            x = Math.floor(x / k);
        }
        return res;
    }
    const x = n * n;
    const y = n * n * n;
    return f(x, 16) + f(y, 36);
}
