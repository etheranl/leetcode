// @desc see:https://leetcode.com/problems/minimize-product-sum-of-two-arrays/description/

impl Solution {
    pub fn min_product_sum(mut nums1: Vec<i32>, mut nums2: Vec<i32>) -> i32 {
        nums1.sort_unstable();
        nums2.sort_unstable();
        nums1
            .iter()
            .zip(nums2.iter().rev())
            .map(|(&a, &b)| a * b)
            .sum()
    }
}
