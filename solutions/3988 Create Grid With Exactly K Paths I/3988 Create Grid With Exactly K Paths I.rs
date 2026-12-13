// @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/description/

impl Solution {
    pub fn create_grid(m: i32, n: i32, k: i32) -> Vec<String> {
        let (m, n, k) = (m as usize, n as usize, k as usize);
        let patterns: &[&[&[&str]]] = &[
            &[],
            &[&["."]],
            &[&["..", ".."]],
            &[&["..", "..", ".."], &["...", "..."]],
            &[
                &["..", "..", "..", ".."],
                &["....", "...."],
                &["..#", "...", "#.."],
            ],
        ];
        if k >= patterns.len() {
            return Vec::new();
        }

        for &pat in patterns[k] {
            let pm = pat.len();
            let pn = pat[0].len();
            if pm > m || pn > n {
                continue;
            }
            let r0 = m - pm;
            let c0 = n - pn;
            let mut grid = vec![vec![b'#'; n]; m];
            for j in 0..=c0 {
                grid[0][j] = b'.';
            }
            for i in 0..=r0 {
                grid[i][c0] = b'.';
            }
            for i in 0..pm {
                let row = pat[i].as_bytes();
                for j in 0..pn {
                    grid[r0 + i][c0 + j] = row[j];
                }
            }
            return grid
                .into_iter()
                .map(|row| String::from_utf8(row).unwrap())
                .collect();
        }
        Vec::new()
    }
}
