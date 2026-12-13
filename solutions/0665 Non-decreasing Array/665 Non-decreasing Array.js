/**
 * @desc see:https://leetcode.com/problems/non-decreasing-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function checkPossibility(nums) {
    const isSorted = (nums)=>{
        for(let i = 0; i < nums.length - 1; ++i){
            if (nums[i] > nums[i + 1]) {
                return false;
            }
        }
        return true;
    };
    for(let i = 0; i < nums.length - 1; ++i){
        const a = nums[i], b = nums[i + 1];
        if (a > b) {
            nums[i] = b;
            if (isSorted(nums)) {
                return true;
            }
            nums[i] = a;
            nums[i + 1] = a;
            return isSorted(nums);
        }
    }
    return true;
}
