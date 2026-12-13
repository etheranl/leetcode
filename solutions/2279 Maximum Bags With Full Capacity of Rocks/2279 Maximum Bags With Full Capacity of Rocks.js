/**
 * @desc see:https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/description/
 */

/**
 * @param {number[]} capacity
 * @param {number[]} rocks
 * @param {number} additionalRocks
 * @return {number}
 */
function maximumBags(capacity, rocks, additionalRocks) {
    const n = rocks.length;
    for(let i = 0; i < n; ++i){
        capacity[i] -= rocks[i];
    }
    capacity.sort((a, b)=>a - b);
    for(let i = 0; i < n; ++i){
        additionalRocks -= capacity[i];
        if (additionalRocks < 0) {
            return i;
        }
    }
    return n;
}
