// @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-ii/description/

impl Solution {
    pub fn minimum_added_integer(mut nums1: Vec<i32>, mut nums2: Vec<i32>) -> i32 {
        nums1.sort_unstable();
        nums2.sort_unstable();

        let check = |x: i32| -> bool {
            let (mut i, mut j, mut cnt) = (0usize, 0usize, 0);
            while i < nums1.len() && j < nums2.len() {
                if nums2[j] - nums1[i] != x {
                    cnt += 1;
                } else {
                    j += 1;
                }
                i += 1;
            }
            cnt <= 2
        };

        let mut ans = i32::MAX;
        for &a in &nums1[..3] {
            let x = nums2[0] - a;
            if check(x) {
                ans = ans.min(x);
            }
        }
        ans
    }
}
