// @desc see:https://leetcode.com/problems/minimum-xor-path-in-a-grid/description/

impl Solution {
    pub fn min_cost(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mx_val = grid
            .iter()
            .flat_map(|r| r.iter())
            .copied()
            .max()
            .unwrap_or(0) as u32;
        let mx = 1usize << (32 - mx_val.leading_zeros());
        let mut prev = vec![vec![false; mx]; n];

        for i in 0..m {
            let mut curr = vec![vec![false; mx]; n];
            for j in 0..n {
                let x = grid[i][j] as usize;
                if i == 0 && j == 0 {
                    curr[0][x] = true;
                } else {
                    for k in 0..mx {
                        if (i > 0 && prev[j][k ^ x]) || (j > 0 && curr[j - 1][k ^ x]) {
                            curr[j][k] = true;
                        }
                    }
                }
            }
            prev = curr;
        }

        prev[n - 1].iter().position(|&v| v).unwrap() as i32
    }
}
