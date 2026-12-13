// @desc see:https://leetcode.com/problems/convert-1d-array-into-2d-array/description/

impl Solution {
    pub fn construct2_d_array(original: Vec<i32>, m: i32, n: i32) -> Vec<Vec<i32>> {
        let m = m.cast_unsigned() as usize;
        let n = n.cast_unsigned() as usize;

        let mut result = Vec::new();

        if m * n == original.len() {
            result.extend(original.chunks_exact(n).map(Vec::from));
        }

        result
    }
}
