/**
 * @desc see:https://leetcode.com/problems/k-step-array-simulation/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function simulateArray(nums, k) {
    let updated = [
        ...nums
    ];
    const n = nums.length;
    for(let t = 0; t < k; t++){
        for(let i = 0; i < n; i++){
            if (i > 0 && nums[i] > nums[i - 1]) {
                updated[i]++;
            }
            if (i < n - 1 && nums[i] <= nums[i + 1]) {
                updated[i]--;
            }
        }
        nums = [
            ...updated
        ];
    }
    return nums;
}
