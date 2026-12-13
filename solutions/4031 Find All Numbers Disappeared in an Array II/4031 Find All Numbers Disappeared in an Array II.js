/**
 * @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number[][]}
 */
function findDisappearedNumbers(nums, lower, upper) {
    nums.sort((a, b)=>a - b);
    const ans = [];
    let prev = lower - 1;
    for (const x of nums){
        if (x < lower || x > upper) {
            continue;
        }
        if (x - prev > 1) {
            ans.push([
                prev + 1,
                x - 1
            ]);
        }
        prev = x;
    }
    if (prev < upper) {
        ans.push([
            prev + 1,
            upper
        ]);
    }
    return ans;
}
