// @desc see:https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/

impl Solution {
    pub fn num_of_subarrays(arr: Vec<i32>, k: i32, threshold: i32) -> i32 {
        let threshold = threshold * k;
        let (left, right) = arr.split_at(k as _);
        let mut sum = left.iter().sum::<i32>();
        let mut result = i32::from(sum >= threshold);

        for (old, new) in arr.iter().zip(right) {
            sum += new - old;

            if sum >= threshold {
                result += 1;
            }
        }

        result
    }
}
