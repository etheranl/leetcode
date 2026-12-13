/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/description/
 */

/**
 * @param {number[]} usageLimits
 * @return {number}
 */
function maxIncreasingGroups(usageLimits) {
    usageLimits.sort((a, b)=>a - b);
    let k = 0;
    let s = 0;
    for (const x of usageLimits){
        s += x;
        if (s > k) {
            ++k;
            s -= k;
        }
    }
    return k;
}
