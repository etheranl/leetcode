/**
 * @desc see:https://leetcode.com/problems/minimum-rectangles-to-cover-points/description/
 */

/**
 * @param {number[][]} points
 * @param {number} w
 * @return {number}
 */
function minRectanglesToCoverPoints(points, w) {
    points.sort((a, b)=>a[0] - b[0]);
    let [ans, x1] = [
        0,
        -1
    ];
    for (const [x, _] of points){
        if (x > x1) {
            ++ans;
            x1 = x + w;
        }
    }
    return ans;
}
