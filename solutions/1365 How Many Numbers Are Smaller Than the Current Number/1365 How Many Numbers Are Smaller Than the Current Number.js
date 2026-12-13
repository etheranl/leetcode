/**
 * @desc see:https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function smallerNumbersThanCurrent(nums) {
    const search = (nums, x)=>{
        let l = 0, r = nums.length;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const arr = nums.slice().sort((a, b)=>a - b);
    for(let i = 0; i < nums.length; ++i){
        nums[i] = search(arr, nums[i]);
    }
    return nums;
}
