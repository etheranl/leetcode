/**
 * @desc see:https://leetcode.com/problems/count-complete-subarrays-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countCompleteSubarrays(nums) {
    const s = new Set(nums);
    const cnt = s.size;
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        s.clear();
        for(let j = i; j < n; ++j){
            s.add(nums[j]);
            if (s.size === cnt) {
                ++ans;
            }
        }
    }
    return ans;
}
