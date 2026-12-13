/**
 * @desc see:https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/description/
 */

function widestPairOfIndices(nums1, nums2) {
    const d = new Map();
    d.set(0, -1);
    const n = nums1.length;
    let s = 0;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        s += nums1[i] - nums2[i];
        if (d.has(s)) {
            ans = Math.max(ans, i - d.get(s));
        } else {
            d.set(s, i);
        }
    }
    return ans;
}
