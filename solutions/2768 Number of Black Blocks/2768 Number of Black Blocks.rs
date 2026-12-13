// @desc see:https://leetcode.com/problems/number-of-black-blocks/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_black_blocks(m: i32, n: i32, coordinates: Vec<Vec<i32>>) -> Vec<i64> {
        let mut cnt: HashMap<i64, usize> = HashMap::new();
        let dirs = [0i32, 0, -1, -1, 0];
        let n64 = n as i64;
        for e in coordinates {
            let (x, y) = (e[0], e[1]);
            for k in 0..4 {
                let i = x + dirs[k];
                let j = y + dirs[k + 1];
                if i >= 0 && i < m - 1 && j >= 0 && j < n - 1 {
                    *cnt.entry((i as i64) * n64 + (j as i64)).or_insert(0) += 1;
                }
            }
        }
        let mut ans = vec![0i64; 5];
        ans[0] = (m - 1) as i64 * (n - 1) as i64;
        for &x in cnt.values() {
            ans[x] += 1;
            ans[0] -= 1;
        }
        ans
    }
}
