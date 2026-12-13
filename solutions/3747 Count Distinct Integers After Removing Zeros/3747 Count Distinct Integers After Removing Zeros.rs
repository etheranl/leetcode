// @desc see:https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/description/

impl Solution {
    pub fn count_distinct(n: i64) -> i64 {
        fn dfs(
            s: &[u8],
            i: usize,
            zero: usize,
            lead: usize,
            limit: bool,
            memo: &mut [[[i64; 2]; 2]; 20],
        ) -> i64 {
            if i == s.len() {
                return i64::from(zero == 0 && lead == 0);
            }
            if !limit && memo[i][zero][lead] != -1 {
                return memo[i][zero][lead];
            }
            let up = if limit { s[i] - b'0' } else { 9 };
            let mut ans = 0i64;
            for d in 0..=up {
                let nxt_zero = usize::from(zero == 1 || (d == 0 && lead == 0));
                let nxt_lead = usize::from(lead == 1 && d == 0);
                let nxt_limit = limit && d == up;
                ans += dfs(s, i + 1, nxt_zero, nxt_lead, nxt_limit, memo);
            }
            if !limit {
                memo[i][zero][lead] = ans;
            }
            ans
        }

        let s = n.to_string();
        let mut memo = [[[-1i64; 2]; 2]; 20];
        dfs(s.as_bytes(), 0, 0, 1, true, &mut memo)
    }
}
