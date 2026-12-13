/**
 * @desc see:https://leetcode.com/problems/maximum-total-importance-of-roads/description/
 */

/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
function maximumImportance(n, roads) {
    const deg = Array(n).fill(0);
    for (const [a, b] of roads){
        ++deg[a];
        ++deg[b];
    }
    deg.sort((a, b)=>a - b);
    return deg.reduce((acc, cur, idx)=>acc + (idx + 1) * cur, 0);
}
