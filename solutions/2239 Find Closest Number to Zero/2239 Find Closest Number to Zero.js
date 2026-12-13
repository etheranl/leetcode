/**
 * @desc see:https://leetcode.com/problems/find-closest-number-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findClosestNumber(nums) {
    let [ans, d] = [
        0,
        1 << 30
    ];
    for (const x of nums){
        const y = Math.abs(x);
        if (y < d || y == d && x > ans) {
            [ans, d] = [
                x,
                y
            ];
        }
    }
    return ans;
}
