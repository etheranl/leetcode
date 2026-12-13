/**
 * @desc see:https://leetcode.com/problems/make-array-non-decreasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumPossibleSize(nums) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const x of nums){
        if (mx <= x) {
            ++ans;
            mx = x;
        }
    }
    return ans;
}
