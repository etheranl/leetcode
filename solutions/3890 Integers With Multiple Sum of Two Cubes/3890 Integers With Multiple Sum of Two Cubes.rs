// @desc see:https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/description/

use std::collections::HashMap;
use std::sync::OnceLock;

impl Solution {
    pub fn find_good_integers(n: i32) -> Vec<i32> {
        static GOOD: OnceLock<Vec<i32>> = OnceLock::new();
        let good = GOOD.get_or_init(|| {
            const LIMIT: i64 = 1_000_000_000;
            let cubes: Vec<i64> = (0..=1000_i64).map(|i| i * i * i).collect();
            let mut cnt: HashMap<i32, i32> = HashMap::new();
            for a in 1..=1000 {
                for b in a..=1000 {
                    let x = cubes[a] + cubes[b];
                    if x > LIMIT {
                        break;
                    }
                    *cnt.entry(x as i32).or_insert(0) += 1;
                }
            }
            let mut res: Vec<i32> = cnt
                .into_iter()
                .filter_map(|(x, v)| if v > 1 { Some(x) } else { None })
                .collect();
            res.sort_unstable();
            res
        });
        let idx = good.partition_point(|&x| x <= n);
        good[..idx].to_vec()
    }
}
