/**
 * @desc see:https://leetcode.com/problems/smallest-divisible-digit-product-i/description/
 */

/**
 * @param {number} n
 * @param {number} t
 * @return {number}
 */
function smallestNumber(n, t) {
    for(let i = n;; ++i){
        let p = 1;
        for(let x = i; x; x = Math.floor(x / 10)){
            p *= x % 10;
        }
        if (p % t === 0) {
            return i;
        }
    }
}
