// @desc see:https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/description/

use std::sync::OnceLock;

impl Solution {
    pub fn min_days(n: i32) -> i32 {
        static TABLE: OnceLock<Vec<i32>> = OnceLock::new();
        let f = TABLE.get_or_init(|| {
            const MX: usize = 100_001;
            let mut f = vec![i32::MAX / 2; MX];
            f[0] = -1;
            for i in 1..MX {
                let mut j = 1usize;
                while j * (j + 1) / 2 <= i {
                    let s = j * (j + 1) / 2;
                    f[i] = f[i].min(f[i - s] + j as i32 + 1);
                    j += 1;
                }
            }
            f
        });
        f[n as usize]
    }
}
