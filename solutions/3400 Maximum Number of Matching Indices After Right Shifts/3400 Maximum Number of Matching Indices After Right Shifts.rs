// @desc see:https://leetcode.com/problems/maximum-number-of-matching-indices-after-right-shifts/description/

impl Solution {
    pub fn maximum_matching_indices(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let mut ans = 0i32;
        for k in 0..n {
            let mut t = 0i32;
            for (i, &x) in nums2.iter().enumerate() {
                if nums1[(i + k) % n] == x {
                    t += 1;
                }
            }
            ans = ans.max(t);
        }
        ans
    }
}
