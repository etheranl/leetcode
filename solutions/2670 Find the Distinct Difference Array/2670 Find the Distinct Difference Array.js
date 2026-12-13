/**
 * @desc see:https://leetcode.com/problems/find-the-distinct-difference-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function distinctDifferenceArray(nums) {
    const n = nums.length;
    const suf = Array(n + 1).fill(0);
    const s = new Set();
    for(let i = n - 1; i >= 0; --i){
        s.add(nums[i]);
        suf[i] = s.size;
    }
    s.clear();
    const ans = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        s.add(nums[i]);
        ans[i] = s.size - suf[i + 1];
    }
    return ans;
}
