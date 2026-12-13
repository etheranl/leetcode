/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function maxNonOverlapping(nums, target) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let s = 0;
        const vis = new Set();
        vis.add(0);
        for(; i < n; ++i){
            s += nums[i];
            if (vis.has(s - target)) {
                ++ans;
                break;
            }
            vis.add(s);
        }
    }
    return ans;
}
