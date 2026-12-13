// @desc see:https://leetcode.com/problems/length-of-the-longest-increasing-path/description/

impl Solution {
    pub fn max_path_length(mut coordinates: Vec<Vec<i32>>, k: i32) -> i32 {
        let k = k as usize;
        let (kx, ky) = (coordinates[k][0], coordinates[k][1]);
        coordinates.sort_unstable_by(|a, b| a[0].cmp(&b[0]).then_with(|| b[1].cmp(&a[1])));

        let mut g: Vec<i32> = Vec::new();
        for p in coordinates {
            let (x, y) = (p[0], p[1]);
            if (x < kx && y < ky) || (x > kx && y > ky) {
                let j = g.partition_point(|&v| v < y);
                if j < g.len() {
                    g[j] = y;
                } else {
                    g.push(y);
                }
            }
        }
        (g.len() + 1) as i32
    }
}
