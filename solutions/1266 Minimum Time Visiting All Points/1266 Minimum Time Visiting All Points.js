/**
 * @desc see:https://leetcode.com/problems/minimum-time-visiting-all-points/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function minTimeToVisitAllPoints(points) {
    let ans = 0;
    for(let i = 1; i < points.length; i++){
        const dx = Math.abs(points[i][0] - points[i - 1][0]);
        const dy = Math.abs(points[i][1] - points[i - 1][1]);
        ans += Math.max(dx, dy);
    }
    return ans;
}
