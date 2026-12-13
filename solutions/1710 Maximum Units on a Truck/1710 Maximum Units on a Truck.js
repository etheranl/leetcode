/**
 * @desc see:https://leetcode.com/problems/maximum-units-on-a-truck/description/
 */

/**
 * @param {number[][]} boxTypes
 * @param {number} truckSize
 * @return {number}
 */
function maximumUnits(boxTypes, truckSize) {
    boxTypes.sort(([_, a], [__, b])=>b - a);
    let ans = 0;
    for (const [count, size] of boxTypes){
        ans += Math.min(truckSize, count) * size;
        truckSize -= count;
        if (truckSize < 0) {
            break;
        }
    }
    return ans;
}
