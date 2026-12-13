/**
 * @desc see:https://leetcode.com/problems/count-tested-devices-after-test-operations/description/
 */

/**
 * @param {number[]} batteryPercentages
 * @return {number}
 */
function countTestedDevices(batteryPercentages) {
    let ans = 0;
    for (const x of batteryPercentages){
        ans += x > ans ? 1 : 0;
    }
    return ans;
}
