// @desc see:https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/

impl Solution {
    pub fn count_submatrices(grid: Vec<Vec<i32>>, k: i32) -> i64 {
        let rows = grid.len();
        let cols = grid[0].len();
        let mut groups: Vec<Vec<(i64, i64)>> = vec![Vec::new(); cols];
        let mut sums = vec![0i64; cols];
        let mut result = 0i64;

        for row in 0..rows {
            let mut row_lengths = vec![0i64; cols];
            for col in 0..cols {
                if grid[row][col] <= k {
                    row_lengths[col] = if col > 0 && grid[row][col - 1] >= grid[row][col] {
                        row_lengths[col - 1] + 1
                    } else {
                        1
                    };
                    let mut length_count = 1i64;
                    let stack = &mut groups[col];
                    while let Some(&(stack_len, stack_cnt)) = stack.last() {
                        if stack_len > row_lengths[col] {
                            stack.pop();
                            length_count += stack_cnt;
                            sums[col] -= stack_len * stack_cnt;
                        } else {
                            break;
                        }
                    }
                    if stack.last().map_or(true, |&(l, _)| l != row_lengths[col]) {
                        stack.push((row_lengths[col], 0));
                    }
                    stack.last_mut().unwrap().1 += length_count;
                    sums[col] += row_lengths[col] * length_count;
                    result += sums[col];
                } else {
                    groups[col].clear();
                    sums[col] = 0;
                }
            }
        }

        result
    }
}
