/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
function minOperations(nums1, nums2, k) {
    let [a, b] = [
        0,
        0
    ];
    for(let i = 0; i < nums1.length; ++i){
        const [x, y] = [
            nums1[i],
            nums2[i]
        ];
        if (x === y) {
            continue;
        }
        if (k === 0 || (x - y) % k !== 0) {
            return -1;
        }
        const t = (x - y) / k;
        if (t < 0) {
            a += -t;
        } else {
            b += t;
        }
    }
    return a === b ? a : -1;
}
