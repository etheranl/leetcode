/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minOperations(nums1, nums2) {
    const n = nums1.length;
    const f = (x, y)=>{
        let cnt = 0;
        for(let i = 0; i < n - 1; ++i){
            if (nums1[i] <= x && nums2[i] <= y) {
                continue;
            }
            if (!(nums1[i] <= y && nums2[i] <= x)) {
                return -1;
            }
            ++cnt;
        }
        return cnt;
    };
    const a = f(nums1.at(-1), nums2.at(-1));
    const b = f(nums2.at(-1), nums1.at(-1));
    return a + b === -2 ? -1 : Math.min(a, b + 1);
}
