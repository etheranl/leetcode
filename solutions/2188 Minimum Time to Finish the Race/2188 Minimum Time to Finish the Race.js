/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-finish-the-race/description/
 */

/**
 * @param {number[][]} tires
 * @param {number} changeTime
 * @param {number} numLaps
 * @return {number}
 */
function minimumFinishTime(tires, changeTime, numLaps) {
    const cost = Array(18).fill(Infinity);
    for (const [f, r] of tires){
        let s = 0;
        let t = f;
        for(let i = 1; t <= changeTime + f; ++i){
            s += t;
            cost[i] = Math.min(cost[i], s);
            t *= r;
        }
    }
    const f = Array(numLaps + 1).fill(Infinity);
    f[0] = -changeTime;
    for(let i = 1; i <= numLaps; ++i){
        for(let j = 1; j < Math.min(18, i + 1); ++j){
            f[i] = Math.min(f[i], f[i - j] + cost[j]);
        }
        f[i] += changeTime;
    }
    return f[numLaps];
}
