// @desc see:https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/description/

impl Solution {
    pub fn restore_matrix(row_sum: Vec<i32>, col_sum: Vec<i32>) -> Vec<Vec<i32>> {
        let mut result = vec![vec![0; col_sum.len()]; row_sum.len()];
        let mut row_iter = result.iter_mut().map(Vec::as_mut_slice).zip(row_sum.iter().copied());
        let mut column_iter = col_sum.iter().copied();
        let mut row = row_iter.next().unwrap();
        let mut column_sum = column_iter.next().unwrap();
        let mut x = 0;

        loop {
            if column_sum < row.1 {
                row.0[x] = column_sum;

                let next_column_sum = column_iter.next().unwrap();

                row.1 -= column_sum;
                column_sum = next_column_sum;
                x += 1;
            } else {
                row.0[x] = row.1;

                if let Some(next_row) = row_iter.next() {
                    column_sum -= row.1;
                    row = next_row;
                } else {
                    break;
                }
            }
        }

        result
    }
}
