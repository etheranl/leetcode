/**
 * @desc see:https://leetcode.com/problems/number-of-zero-filled-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function zeroFilledSubarray(nums) {
    let [ans, cnt] = [
        0,
        0
    ];
    for (const x of nums){
        if (!x) {
            ans += ++cnt;
        } else {
            cnt = 0;
        }
    }
    return ans;
}
