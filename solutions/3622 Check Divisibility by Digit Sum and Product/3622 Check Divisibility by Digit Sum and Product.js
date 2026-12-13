/**
 * @desc see:https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function checkDivisibility(n) {
    let [s, p] = [
        0,
        1
    ];
    let x = n;
    while(x !== 0){
        const v = x % 10;
        x = Math.floor(x / 10);
        s += v;
        p *= v;
    }
    return n % (s + p) === 0;
}
