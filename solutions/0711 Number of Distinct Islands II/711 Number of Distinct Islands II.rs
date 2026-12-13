// @desc see:https://leetcode.com/problems/number-of-distinct-islands-ii/description/

use std::collections::HashSet;

impl Solution {
    pub fn num_distinct_islands2(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len();
        let cols = grid[0].len();
        let mut visited = vec![vec![false; cols]; rows];
        let mut unique_shapes: HashSet<Vec<(i32, i32)>> = HashSet::new();

        for i in 0..rows {
            for j in 0..cols {
                if grid[i][j] == 1 && !visited[i][j] {
                    let mut cells = Vec::new();
                    Self::dfs(&grid, &mut visited, i, j, &mut cells);
                    unique_shapes.insert(Self::normalize(&cells));
                }
            }
        }

        unique_shapes.len() as i32
    }

    fn dfs(
        grid: &[Vec<i32>],
        visited: &mut [Vec<bool>],
        r: usize,
        c: usize,
        cells: &mut Vec<(i32, i32)>,
    ) {
        if visited[r][c] || grid[r][c] == 0 {
            return;
        }
        visited[r][c] = true;
        cells.push((r as i32, c as i32));

        let rows = grid.len();
        let cols = grid[0].len();
        if r + 1 < rows {
            Self::dfs(grid, visited, r + 1, c, cells);
        }
        if r > 0 {
            Self::dfs(grid, visited, r - 1, c, cells);
        }
        if c + 1 < cols {
            Self::dfs(grid, visited, r, c + 1, cells);
        }
        if c > 0 {
            Self::dfs(grid, visited, r, c - 1, cells);
        }
    }

    fn normalize(cells: &[(i32, i32)]) -> Vec<(i32, i32)> {
        let mut best: Option<Vec<(i32, i32)>> = None;
        for t in 0..8 {
            let mut shape: Vec<(i32, i32)> = cells
                .iter()
                .map(|&(r, c)| match t {
                    0 => (r, c),
                    1 => (r, -c),
                    2 => (-r, c),
                    3 => (-r, -c),
                    4 => (c, r),
                    5 => (c, -r),
                    6 => (-c, r),
                    _ => (-c, -r),
                })
                .collect();
            shape.sort_unstable();
            let (min_r, min_c) = shape[0];
            for p in &mut shape {
                p.0 -= min_r;
                p.1 -= min_c;
            }
            if best.as_ref().is_none_or(|b| shape < *b) {
                best = Some(shape);
            }
        }
        best.unwrap()
    }
}
