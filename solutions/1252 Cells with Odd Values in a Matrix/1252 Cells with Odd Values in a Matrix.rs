// @desc see:https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/description/

impl Solution {
    pub fn odd_cells(m: i32, n: i32, indices: Vec<Vec<i32>>) -> i32 {
        let m = m.cast_unsigned();
        let n = n.cast_unsigned();
        let mut row_states = 0_u64;
        let mut column_states = 0_u64;

        for index in &indices {
            let [r, c] = index.as_slice().try_into().unwrap();

            row_states ^= 1 << r;
            column_states ^= 1 << c;
        }

        let row_flipped = row_states.count_ones();
        let column_flipped = column_states.count_ones();

        (row_flipped * n + column_flipped * m - row_flipped * column_flipped * 2) as _
    }
}
