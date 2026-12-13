/**
 * @desc see:https://leetcode.com/problems/mirror-distance-of-an-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function mirrorDistance(n) {
    const reverse = (x)=>{
        let y = 0;
        for(; x > 0; x = Math.floor(x / 10)){
            y = y * 10 + x % 10;
        }
        return y;
    };
    return Math.abs(n - reverse(n));
}
