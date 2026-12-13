/**
 * @desc see:https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canBeIncreasing(nums) {
    const n = nums.length;
    const check = (k)=>{
        let pre = 0;
        for(let i = 0; i < n; ++i){
            if (i === k) {
                continue;
            }
            if (pre >= nums[i]) {
                return false;
            }
            pre = nums[i];
        }
        return true;
    };
    let i = 0;
    while(i + 1 < n && nums[i] < nums[i + 1]){
        ++i;
    }
    return check(i) || check(i + 1);
}
