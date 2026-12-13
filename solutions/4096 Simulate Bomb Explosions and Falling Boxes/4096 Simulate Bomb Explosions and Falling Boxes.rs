// @desc see:https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/

impl Solution {
    pub fn final_grid(mut grid: Vec<Vec<char>>) -> Vec<Vec<char>> {
        let m = grid.len();
        let n = grid[0].len();
        const DIRS: [(isize, isize); 4] = [(1, 0), (0, 1), (-1, 0), (0, -1)];
        const NBRS: [(isize, isize); 8] = [
            (-1, -1), (-1, 0), (-1, 1),
            (0, -1),           (0, 1),
            (1, -1),  (1, 0),  (1, 1),
        ];

        let mut bombs = Vec::new();
        for (r, row) in grid.iter().enumerate() {
            for (c, &ch) in row.iter().enumerate() {
                if ch == '*' {
                    bombs.push((r, c));
                }
            }
        }

        loop {
            let mut changed = false;
            let mut exploded = Vec::new();
            for &(r, c) in &bombs {
                for &(dr, dc) in &DIRS {
                    let nr = r as isize + dr;
                    let nc = c as isize + dc;
                    if nr >= 0
                        && nr < m as isize
                        && nc >= 0
                        && nc < n as isize
                        && grid[nr as usize][nc as usize] == '#'
                    {
                        exploded.push((r, c));
                        break;
                    }
                }
            }

            for (r, c) in exploded {
                for &(dr, dc) in &NBRS {
                    let nr = r as isize + dr;
                    let nc = c as isize + dc;
                    if nr >= 0
                        && nr < m as isize
                        && nc >= 0
                        && nc < n as isize
                        && grid[nr as usize][nc as usize] == '#'
                    {
                        grid[nr as usize][nc as usize] = '-';
                        changed = true;
                    }
                }
            }

            for c in 0..n {
                for r in (0..m.saturating_sub(1)).rev() {
                    if grid[r][c] == '#' && grid[r + 1][c] == '-' {
                        grid[r][c] = '-';
                        grid[r + 1][c] = '#';
                        changed = true;
                    }
                }
            }

            if !changed {
                break;
            }
        }

        grid
    }
}
