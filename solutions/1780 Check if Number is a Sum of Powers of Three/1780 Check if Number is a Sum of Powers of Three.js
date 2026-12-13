/**
 * @desc see:https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function checkPowersOfThree(n) {
    while(n){
        if (n % 3 > 1) return false;
        n = Math.floor(n / 3);
    }
    return true;
}
