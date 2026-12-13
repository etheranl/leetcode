/**
 * @desc see:https://leetcode.com/problems/find-nearest-point-that-has-the-same-x-or-y-coordinate/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @param {number[][]} points
 * @return {number}
 */
function nearestValidPoint(x, y, points) {
    let res = -1;
    let midDif = Infinity;
    points.forEach(([px, py], i)=>{
        if (px != x && py != y) {
            return;
        }
        const dif = Math.abs(px - x) + Math.abs(py - y);
        if (dif < midDif) {
            midDif = dif;
            res = i;
        }
    });
    return res;
}
