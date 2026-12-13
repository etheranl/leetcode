/**
 * @desc see:https://leetcode.com/problems/replace-elements-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
function arrayChange(nums, operations) {
    const d = new Map(nums.map((x, i)=>[
            x,
            i
        ]));
    for (const [x, y] of operations){
        nums[d.get(x)] = y;
        d.set(y, d.get(x));
    }
    return nums;
}
