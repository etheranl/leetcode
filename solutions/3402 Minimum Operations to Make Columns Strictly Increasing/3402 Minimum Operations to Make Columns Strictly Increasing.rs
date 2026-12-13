// @desc see:https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/description/

impl Solution {
    pub fn minimum_operations(grid: Vec<Vec<i32>>) -> i32 {
        let mut result = 0;

        for column in 0..grid.first().map_or(0, Vec::len) {
            let mut prev = i32::MIN;

            for row in &grid {
                let value = row[column];

                if value <= prev {
                    prev += 1;
                    result += prev - value;
                } else {
                    prev = value;
                }
            }
        }

        result
    }
}
