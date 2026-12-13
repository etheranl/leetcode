// @desc see:https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/

impl Solution {
    pub fn min_operations(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let count_swaps = |x: i32, y: i32| -> i32 {
            let mut cnt = 0;
            for i in 0..(n - 1) {
                let (a, b) = (nums1[i], nums2[i]);
                if a <= x && b <= y {
                    continue;
                }
                if !(a <= y && b <= x) {
                    return -1;
                }
                cnt += 1;
            }
            cnt
        };
        let a = count_swaps(nums1[n - 1], nums2[n - 1]);
        let b = count_swaps(nums2[n - 1], nums1[n - 1]);
        if a == -1 {
            -1
        } else {
            a.min(b + 1)
        }
    }
}
