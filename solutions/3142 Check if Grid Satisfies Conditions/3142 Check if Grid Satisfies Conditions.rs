// @desc see:https://leetcode.com/problems/check-if-grid-satisfies-conditions/description/

impl Solution {
    pub fn satisfies_conditions(grid: Vec<Vec<i32>>) -> bool {
        let (first_row, rest_rows) = grid.split_first().unwrap();
        let mut prev = -1;

        first_row.iter().all(|&value| {
            let result = value != prev;

            prev = value;

            result
        }) && first_row
            .iter()
            .enumerate()
            .all(|(column, &value)| rest_rows.iter().all(|row| row[column] == value))
    }
}
