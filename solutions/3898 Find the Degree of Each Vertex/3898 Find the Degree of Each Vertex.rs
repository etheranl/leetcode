// @desc see:https://leetcode.com/problems/find-the-degree-of-each-vertex/description/

impl Solution {
    pub fn find_degrees(matrix: Vec<Vec<i32>>) -> Vec<i32> {
        matrix.iter().map(|row| row.iter().sum()).collect()
    }
}
