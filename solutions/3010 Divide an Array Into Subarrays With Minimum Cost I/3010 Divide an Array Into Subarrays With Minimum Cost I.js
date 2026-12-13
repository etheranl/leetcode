/**
 * @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumCost(nums) {
    let [a, b, c] = [
        nums[0],
        100,
        100
    ];
    for (const x of nums.slice(1)){
        if (x < b) {
            [b, c] = [
                x,
                b
            ];
        } else if (x < c) {
            c = x;
        }
    }
    return a + b + c;
}
