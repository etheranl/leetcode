/**
 * @desc see:https://leetcode.com/problems/maximum-size-of-a-set-after-removals/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function maximumSetSize(nums1, nums2) {
    const s1 = new Set(nums1);
    const s2 = new Set(nums2);
    const n = nums1.length;
    let [a, b, c] = [
        0,
        0,
        0
    ];
    for (const x of s1){
        if (!s2.has(x)) {
            ++a;
        }
    }
    for (const x of s2){
        if (!s1.has(x)) {
            ++b;
        } else {
            ++c;
        }
    }
    a = Math.min(a, n >> 1);
    b = Math.min(b, n >> 1);
    return Math.min(a + b + c, n);
}
