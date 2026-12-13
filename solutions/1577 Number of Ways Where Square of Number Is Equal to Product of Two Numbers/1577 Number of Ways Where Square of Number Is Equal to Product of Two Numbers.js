/**
 * @desc see:https://leetcode.com/problems/number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function numTriplets(nums1, nums2) {
    const cnt1 = count(nums1);
    const cnt2 = count(nums2);
    return cal(cnt1, nums2) + cal(cnt2, nums1);
}
function count(nums) {
    const cnt = new Map();
    for(let j = 0; j < nums.length; ++j){
        for(let k = j + 1; k < nums.length; ++k){
            const x = nums[j] * nums[k];
            cnt.set(x, (cnt.get(x) || 0) + 1);
        }
    }
    return cnt;
}
function cal(cnt, nums) {
    return nums.reduce((acc, x)=>acc + (cnt.get(x * x) || 0), 0);
}
