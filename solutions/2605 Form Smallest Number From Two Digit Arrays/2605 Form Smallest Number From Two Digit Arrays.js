/**
 * @desc see:https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minNumber(nums1, nums2) {
    let ans = 100;
    for (const a of nums1){
        for (const b of nums2){
            if (a === b) {
                ans = Math.min(ans, a);
            } else {
                ans = Math.min(ans, a * 10 + b, b * 10 + a);
            }
        }
    }
    return ans;
}
