// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_operations_to_make_equal(x: i32, y: i32) -> i32 {
        fn dfs(x: i32, y: i32, f: &mut HashMap<i32, i32>) -> i32 {
            if y >= x {
                return y - x;
            }
            if let Some(&v) = f.get(&x) {
                return v;
            }
            let a = x % 5 + 1 + dfs(x / 5, y, f);
            let b = 5 - x % 5 + 1 + dfs(x / 5 + 1, y, f);
            let c = x % 11 + 1 + dfs(x / 11, y, f);
            let d = 11 - x % 11 + 1 + dfs(x / 11 + 1, y, f);
            let res = (x - y).min(a).min(b).min(c).min(d);
            f.insert(x, res);
            res
        }

        let mut f = HashMap::new();
        dfs(x, y, &mut f)
    }
}
