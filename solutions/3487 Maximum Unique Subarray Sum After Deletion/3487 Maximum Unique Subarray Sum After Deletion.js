/**
 * @desc see:https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSum(nums) {
    const mx = Math.max(...nums);
    if (mx <= 0) {
        return mx;
    }
    const s = new Set();
    let ans = 0;
    for (const x of nums){
        if (x < 0 || s.has(x)) {
            continue;
        }
        ans += x;
        s.add(x);
    }
    return ans;
}
