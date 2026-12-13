// @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/

impl Solution {
    pub fn create_grid(k: i32) -> Vec<String> {
        let l = (32 - k.leading_zeros()) as usize;
        let m = 2 * l;
        let n = l + 3;
        let mut grid = vec![vec![b'#'; n]; m];

        for i in 0..l {
            let r = 2 * i;
            grid[r][i] = b'.';
            grid[r][i + 1] = b'.';
            grid[r + 1][i] = b'.';
            grid[r + 1][i + 1] = b'.';
            if (k >> i) & 1 != 0 {
                for c in (i + 2)..n {
                    grid[r][c] = b'.';
                }
            }
        }
        for r in 0..m {
            grid[r][n - 1] = b'.';
        }

        grid.into_iter()
            .map(|row| String::from_utf8(row).unwrap())
            .collect()
    }
}
