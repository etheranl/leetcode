/**
 * @desc see:https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function subtractProductAndSum(n) {
    let [x, y] = [
        1,
        0
    ];
    for(; n > 0; n = Math.floor(n / 10)){
        const v = n % 10;
        x *= v;
        y += v;
    }
    return x - y;
}
