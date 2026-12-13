// @desc see:https://leetcode.com/problems/transform-array-using-pair-operations/description/

impl Solution {
    pub fn can_transform(source: Vec<i32>, target: Vec<i32>) -> bool {
        let sum = |v: &Vec<i32>| v.iter().fold(0, |sum, &x| sum + i64::from(x));

        sum(&source) == sum(&target)
    }
}
