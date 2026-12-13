/**
 * @desc see:https://leetcode.com/problems/three-consecutive-odds/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function threeConsecutiveOdds(arr) {
    let cnt = 0;
    for (const x of arr){
        if (x & 1) {
            if (++cnt == 3) {
                return true;
            }
        } else {
            cnt = 0;
        }
    }
    return false;
}
