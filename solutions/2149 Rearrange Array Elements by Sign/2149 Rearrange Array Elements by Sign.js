/**
 * @desc see:https://leetcode.com/problems/rearrange-array-elements-by-sign/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function rearrangeArray(nums) {
    const ans = Array(nums.length);
    let [i, j] = [
        0,
        1
    ];
    for (const x of nums){
        if (x > 0) {
            ans[i] = x;
            i += 2;
        } else {
            ans[j] = x;
            j += 2;
        }
    }
    return ans;
}
