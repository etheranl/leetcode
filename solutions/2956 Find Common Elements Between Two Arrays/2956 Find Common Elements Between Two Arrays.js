/**
 * @desc see:https://leetcode.com/problems/find-common-elements-between-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
function findIntersectionValues(nums1, nums2) {
    const s1 = Array(101).fill(0);
    const s2 = Array(101).fill(0);
    for (const x of nums1){
        s1[x] = 1;
    }
    for (const x of nums2){
        s2[x] = 1;
    }
    const ans = Array(2).fill(0);
    for (const x of nums1){
        ans[0] += s2[x];
    }
    for (const x of nums2){
        ans[1] += s1[x];
    }
    return ans;
}
