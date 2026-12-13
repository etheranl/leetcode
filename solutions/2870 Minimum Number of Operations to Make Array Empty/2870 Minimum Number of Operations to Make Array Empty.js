/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const count = new Map();
    for (const num of nums){
        count.set(num, (count.get(num) ?? 0) + 1);
    }
    let ans = 0;
    for (const [_, c] of count){
        if (c < 2) {
            return -1;
        }
        ans += (c + 2) / 3 | 0;
    }
    return ans;
}
