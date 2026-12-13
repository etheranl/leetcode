/**
 * @desc see:https://leetcode.com/problems/ant-on-the-boundary/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function returnToBoundaryCount(nums) {
    let [ans, s] = [
        0,
        0
    ];
    for (const x of nums){
        s += x;
        ans += s === 0 ? 1 : 0;
    }
    return ans;
}
