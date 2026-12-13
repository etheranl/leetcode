/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-majority-element-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function countMajoritySubarrays(nums, target) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let cnt = 0;
        for(let j = i; j < n; ++j){
            const k = j - i + 1;
            cnt += nums[j] == target ? 1 : 0;
            if (cnt * 2 > k) {
                ++ans;
            }
        }
    }
    return ans;
}
