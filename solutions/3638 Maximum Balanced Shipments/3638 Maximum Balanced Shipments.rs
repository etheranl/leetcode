// @desc see:https://leetcode.com/problems/maximum-balanced-shipments/description/

impl Solution {
    pub fn max_balanced_shipments(weight: Vec<i32>) -> i32 {
        let weight = weight.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut prev = 0;
        let mut result = 0;

        for weight in weight {
            if weight < prev {
                prev = 0;
                result += 1;
            } else {
                prev = weight;
            }
        }

        result
    }
}
