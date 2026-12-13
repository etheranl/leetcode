/**
 * @desc see:https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/description/
 */

/**
 * @param {number[]} nextVisit
 * @return {number}
 */
function firstDayBeenInAllRooms(nextVisit) {
    const n = nextVisit.length;
    const mod = 1e9 + 7;
    const f = new Array(n).fill(0);
    for(let i = 1; i < n; ++i){
        f[i] = (f[i - 1] + 1 + f[i - 1] - f[nextVisit[i - 1]] + 1 + mod) % mod;
    }
    return f[n - 1];
}
