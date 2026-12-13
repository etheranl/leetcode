// @desc see:https://leetcode.com/problems/inverse-coin-change/description/

impl Solution {
    pub fn find_coins(num_ways: Vec<i32>) -> Vec<i32> {
        let n = num_ways.len();
        let mut f = vec![0i64; n + 1];
        f[0] = 1;
        let mut ans = Vec::new();

        for i in 1..=n {
            let ways = num_ways[i - 1] as i64;
            if ways == f[i] {
                continue;
            }
            if ways - 1 != f[i] {
                return Vec::new();
            }
            ans.push(i as i32);
            for j in i..=n {
                f[j] = f[j].saturating_add(f[j - i]);
            }
        }

        ans
    }
}
