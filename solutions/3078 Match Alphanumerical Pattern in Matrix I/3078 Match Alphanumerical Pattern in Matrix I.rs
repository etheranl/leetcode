// @desc see:https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/description/

impl Solution {
    pub fn find_pattern(board: Vec<Vec<i32>>, pattern: Vec<String>) -> Vec<i32> {
        let m = board.len();
        let n = board[0].len();
        let r = pattern.len();
        let c = pattern[0].len();
        let pat: Vec<&[u8]> = pattern.iter().map(|s| s.as_bytes()).collect();
        let check = |i: usize, j: usize| -> bool {
            let mut d1 = [-1i32; 26];
            let mut d2 = [-1i32; 10];
            for a in 0..r {
                for b in 0..c {
                    let cell = board[i + a][j + b];
                    let ch = pat[a][b];
                    if ch.is_ascii_digit() {
                        if (ch - b'0') as i32 != cell {
                            return false;
                        }
                    } else {
                        let v = (ch - b'a') as usize;
                        let cu = cell as usize;
                        if d1[v] != -1 && d1[v] != cell {
                            return false;
                        }
                        if d2[cu] != -1 && d2[cu] != v as i32 {
                            return false;
                        }
                        d1[v] = cell;
                        d2[cu] = v as i32;
                    }
                }
            }
            true
        };
        for i in 0..=m - r {
            for j in 0..=n - c {
                if check(i, j) {
                    return vec![i as i32, j as i32];
                }
            }
        }
        vec![-1, -1]
    }
}
