/**
 * @desc see:https://leetcode.com/problems/count-the-hidden-sequences/description/
 */

/**
 * @param {number[]} differences
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
function numberOfArrays(differences, lower, upper) {
    let [x, mi, mx] = [
        0,
        0,
        0
    ];
    for (const d of differences){
        x += d;
        mi = Math.min(mi, x);
        mx = Math.max(mx, x);
    }
    return Math.max(0, upper - lower - (mx - mi) + 1);
}
