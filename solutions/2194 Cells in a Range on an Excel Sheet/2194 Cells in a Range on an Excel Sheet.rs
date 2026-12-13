// @desc see:https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/description/

use std::str;

impl Solution {
    pub fn cells_in_range(s: String) -> Vec<String> {
        let [column_0, row_0, _, column_1, row_1] = s.into_bytes().try_into().ok().unwrap();
        let mut result = Vec::with_capacity(usize::from(column_1 - column_0 + 1));

        for column in column_0..=column_1 {
            for row in row_0..=row_1 {
                result.push(str::from_utf8(&[column, row]).unwrap().to_string());
            }
        }

        result
    }
}
