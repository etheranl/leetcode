/**
 * @desc see:https://leetcode.com/problems/maximum-running-time-of-n-computers/description/
 */

/**
 * @param {number} n
 * @param {number[]} batteries
 * @return {number}
 */
function maxRunTime(n, batteries) {
    let l = 0n;
    let r = 0n;
    for (const x of batteries){
        r += BigInt(x);
    }
    while(l < r){
        const mid = l + r + 1n >> 1n;
        let s = 0n;
        for (const x of batteries){
            s += BigInt(Math.min(x, Number(mid)));
        }
        if (s >= mid * BigInt(n)) {
            l = mid;
        } else {
            r = mid - 1n;
        }
    }
    return Number(l);
}
