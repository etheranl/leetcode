/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minDeletion(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n - 1; ++i){
        if (nums[i] === nums[i + 1]) {
            ++ans;
        } else {
            ++i;
        }
    }
    ans += (n - ans) % 2;
    return ans;
}
