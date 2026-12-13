/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/description/
 */

function maximumMatchingIndices(nums1, nums2) {
    const n = nums1.length;
    let ans = 0;
    for(let k = 0; k < n; ++k){
        let t = 0;
        for(let i = 0; i < n; ++i){
            if (nums1[(i + k) % n] === nums2[i]) {
                ++t;
            }
        }
        ans = Math.max(ans, t);
    }
    return ans;
}
