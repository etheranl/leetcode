// @desc see:https://leetcode.com/problems/nested-list-weight-sum/description/

impl Solution {
    pub fn depth_sum_r(nested_list: &NestedInteger, level: i32) -> i32 {
        match nested_list {
            NestedInteger::Int(x) => level * x,
            NestedInteger::List(v) => v
                .iter()
                .fold(0, |acc, x| acc + Self::depth_sum_r(x, level + 1)),
        }
    }
    fn depth_sum(nested_list: Vec<NestedInteger>) -> i32 {
        nested_list
            .iter()
            .fold(0, |acc, x| acc + Self::depth_sum_r(x, 1))
    }
}
