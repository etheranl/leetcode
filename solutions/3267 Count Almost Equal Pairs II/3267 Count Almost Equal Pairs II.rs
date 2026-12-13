// @desc see:https://leetcode.com/problems/count-almost-equal-pairs-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_pairs(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut vis: Vec<i32> = Vec::with_capacity(400);
        let mut ans = 0;

        for &x in &nums {
            vis.clear();
            vis.push(x);
            let mut s = x.to_string().into_bytes();
            let m = s.len();
            for j in 0..m {
                for i in 0..j {
                    s.swap(i, j);
                    let y = s.iter().fold(0i32, |acc, &b| acc * 10 + (b - b'0') as i32);
                    vis.push(y);
                    for q in (i + 1)..m {
                        for p in (i + 1)..q {
                            s.swap(p, q);
                            let z = s.iter().fold(0i32, |acc, &b| acc * 10 + (b - b'0') as i32);
                            vis.push(z);
                            s.swap(p, q);
                        }
                    }
                    s.swap(i, j);
                }
            }
            vis.sort_unstable();
            vis.dedup();
            for &y in &vis {
                if let Some(&c) = cnt.get(&y) {
                    ans += c;
                }
            }
            *cnt.entry(x).or_insert(0) += 1;
        }
        ans
    }
}
