// @desc see:https://leetcode.com/problems/candy-crush/description/

impl Solution {
    pub fn candy_crush(mut board: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = board.len();
        let m = board[0].len();
        let mut found = true;
        let mut marked = vec![vec![false; m]; n];
        while found {
            found = false;
            for i in 0..n {
                for j in 0..m {
                    let val = board[i][j];
                    if val == 0 {
                        continue;
                    }
                    if j + 2 < m && board[i][j + 1] == val && board[i][j + 2] == val {
                        found = true;
                        let mut k = j;
                        while k < m && board[i][k] == val {
                            marked[i][k] = true;
                            k += 1;
                        }
                    }
                    if i + 2 < n && board[i + 1][j] == val && board[i + 2][j] == val {
                        found = true;
                        let mut k = i;
                        while k < n && board[k][j] == val {
                            marked[k][j] = true;
                            k += 1;
                        }
                    }
                }
            }

            for i in 0..n {
                for j in 0..m {
                    if marked[i][j] {
                        marked[i][j] = false;
                        board[i][j] = 0;
                    }
                }
            }
            for j in 0..m {
                let mut k = n;
                for i in (0..n).rev() {
                    if board[i][j] > 0 {
                        let val = board[i][j];
                        board[i][j] = 0;
                        board[k - 1][j] = val;
                        k -= 1;
                    }
                }
            }
        }
        board
    }
}
