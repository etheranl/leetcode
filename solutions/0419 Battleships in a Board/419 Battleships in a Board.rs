// @desc see:https://leetcode.com/problems/battleships-in-a-board/description/

impl Solution {
    pub fn count_battleships(board: Vec<Vec<char>>) -> i32 {
        let mut result = 0;

        for (i, row) in board.iter().enumerate() {
            for (j, &cell) in row.iter().enumerate() {
                result += i32::from(
                    cell == 'X'
                        && board.get(i.wrapping_sub(1)).is_none_or(|values| values[j] == '.')
                        && row.get(j.wrapping_sub(1)).is_none_or(|&c| c == '.')
                        && (row.get(j + 1).is_none_or(|&c| c == '.')
                            || board.get(i + 1).is_none_or(|values| values[j] == '.')),
                );
            }
        }

        result
    }
}
