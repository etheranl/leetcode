/**
 * @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/description/
 */

/**
 * @param {string[]} garbage
 * @param {number[]} travel
 * @return {number}
 */
function garbageCollection(garbage, travel) {
    const last = new Map();
    let ans = 0;
    for(let i = 0; i < garbage.length; ++i){
        const s = garbage[i];
        ans += s.length;
        for (const c of s){
            last.set(c, i);
        }
    }
    let ts = 0;
    for(let i = 1; i <= travel.length; ++i){
        ts += travel[i - 1];
        for (const [_, j] of last){
            if (i === j) {
                ans += ts;
            }
        }
    }
    return ans;
}
