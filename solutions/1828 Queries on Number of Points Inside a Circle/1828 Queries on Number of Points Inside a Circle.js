/**
 * @desc see:https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/description/
 */

/**
 * @param {number[][]} points
 * @param {number[][]} queries
 * @return {number[]}
 */
function countPoints(points, queries) {
    return queries.map(([cx, cy, r])=>{
        let res = 0;
        for (const [px, py] of points){
            if (Math.sqrt((cx - px) ** 2 + (cy - py) ** 2) <= r) {
                res++;
            }
        }
        return res;
    });
}
