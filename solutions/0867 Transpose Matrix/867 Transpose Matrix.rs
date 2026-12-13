// @desc see:https://leetcode.com/problems/transpose-matrix/description/

impl Solution {
    pub fn transpose(matrix: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let columns = matrix.first().map_or(0, Vec::len);

        (0..columns)
            .map(|i| matrix.iter().map(|row| row[i]).collect())
            .collect()
    }
}
