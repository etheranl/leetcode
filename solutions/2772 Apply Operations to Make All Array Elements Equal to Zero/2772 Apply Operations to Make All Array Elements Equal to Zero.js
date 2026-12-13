/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function checkArray(nums, k) {
    const n = nums.length;
    const d = Array(n + 1).fill(0);
    let s = 0;
    for(let i = 0; i < n; ++i){
        s += d[i];
        nums[i] += s;
        if (nums[i] === 0) {
            continue;
        }
        if (nums[i] < 0 || i + k > n) {
            return false;
        }
        s -= nums[i];
        d[i + k] += nums[i];
    }
    return true;
}
