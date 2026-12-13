// @desc see:https://leetcode.com/problems/digit-count-in-range/description/

impl Solution {
    pub fn digits_count(d: i32, low: i32, high: i32) -> i32 {
        Self::count_up_to(high, d) - Self::count_up_to(low - 1, d)
    }

    fn count_up_to(mut n: i32, d: i32) -> i32 {
        if n <= 0 {
            return 0;
        }
        let mut digits = [0i32; 12];
        let mut len = 0usize;
        while n > 0 {
            len += 1;
            digits[len] = n % 10;
            n /= 10;
        }

        let mut dp = [[-1i32; 12]; 12];

        fn dfs(
            pos: usize,
            cnt: i32,
            lead: bool,
            limit: bool,
            d: i32,
            digits: &[i32; 12],
            dp: &mut [[i32; 12]; 12],
        ) -> i32 {
            if pos == 0 {
                return cnt;
            }
            if !lead && !limit && dp[pos][cnt as usize] != -1 {
                return dp[pos][cnt as usize];
            }
            let up = if limit { digits[pos] } else { 9 };
            let mut ans = 0;
            for i in 0..=up {
                if i == 0 && lead {
                    ans += dfs(pos - 1, cnt, true, limit && i == up, d, digits, dp);
                } else {
                    let t = cnt + i32::from(i == d);
                    ans += dfs(pos - 1, t, false, limit && i == up, d, digits, dp);
                }
            }
            if !lead && !limit {
                dp[pos][cnt as usize] = ans;
            }
            ans
        }

        dfs(len, 0, true, true, d, &digits, &mut dp)
    }
}
