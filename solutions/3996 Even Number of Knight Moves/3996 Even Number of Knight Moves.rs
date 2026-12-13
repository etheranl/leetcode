// @desc see:https://leetcode.com/problems/even-number-of-knight-moves/description/

impl Solution {
    pub fn can_reach(start: Vec<i32>, target: Vec<i32>) -> bool {
        start.iter().zip(target).map(|(lhs, rhs)| lhs - rhs).sum::<i32>() & 1 == 0
    }
}
