/**
 * @desc see:https://leetcode.com/problems/pass-the-pillow/description/
 */

/**
 * @param {number} n
 * @param {number} time
 * @return {number}
 */
function passThePillow(n, time) {
    let ans = 1, k = 1;
    while(time-- > 0){
        ans += k;
        if (ans === 1 || ans === n) {
            k *= -1;
        }
    }
    return ans;
}
