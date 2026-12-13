// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/description/

impl Solution {
    pub fn minimum_operations(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut f = [0i32; 10];

        for i in 0..n {
            let mut cnt = [0i32; 10];
            for row in &grid {
                cnt[row[i] as usize] += 1;
            }
            let mut nf = [1 << 29; 10];
            if i == 0 {
                for j in 0..10 {
                    nf[j] = m as i32 - cnt[j];
                }
            } else {
                for j in 0..10 {
                    let cost = m as i32 - cnt[j];
                    for k in 0..10 {
                        if j != k {
                            nf[j] = nf[j].min(f[k] + cost);
                        }
                    }
                }
            }
            f = nf;
        }
        *f.iter().min().unwrap()
    }
}
