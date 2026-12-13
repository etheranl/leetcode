/**
 * @desc see:https://leetcode.com/problems/minimize-product-sum-of-two-arrays/description/
 */

function minProductSum(nums1, nums2) {
    nums1.sort((a, b)=>a - b);
    nums2.sort((a, b)=>b - a);
    let ans = 0;
    for(let i = 0; i < nums1.length; ++i){
        ans += nums1[i] * nums2[i];
    }
    return ans;
}
