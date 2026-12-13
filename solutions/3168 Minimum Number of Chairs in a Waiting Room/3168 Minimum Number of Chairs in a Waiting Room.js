/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumChairs(s) {
    let [cnt, left] = [
        0,
        0
    ];
    for (const c of s){
        if (c === 'E') {
            if (left > 0) {
                --left;
            } else {
                ++cnt;
            }
        } else {
            ++left;
        }
    }
    return cnt;
}
