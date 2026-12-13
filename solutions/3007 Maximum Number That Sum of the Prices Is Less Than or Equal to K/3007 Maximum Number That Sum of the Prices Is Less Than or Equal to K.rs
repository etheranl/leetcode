// @desc see:https://leetcode.com/problems/maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k/description/

impl Solution {
    pub fn find_maximum_number(k: i64, x: i32) -> i64 {
        fn dfs(
            pos: usize,
            cnt: usize,
            limit: bool,
            num: i64,
            x: usize,
            f: &mut [[i64; 65]; 65],
        ) -> i64 {
            if pos == 0 {
                return cnt as i64;
            }
            if !limit && f[pos][cnt] != -1 {
                return f[pos][cnt];
            }
            let up = if limit {
                ((num >> (pos - 1)) & 1) as usize
            } else {
                1
            };
            let mut ans = 0i64;
            for i in 0..=up {
                let v = cnt + usize::from(i == 1 && pos % x == 0);
                ans += dfs(pos - 1, v, limit && i == up, num, x, f);
            }
            if !limit {
                f[pos][cnt] = ans;
            }
            ans
        }

        let mut l = 1i64;
        let mut r = 100_000_000_000_000_000i64;
        let x = x as usize;
        while l < r {
            let mid = (l + r + 1) >> 1;
            let m = (64 - (mid as u64).leading_zeros()) as usize;
            let mut f = [[-1i64; 65]; 65];
            if dfs(m, 0, true, mid, x, &mut f) <= k {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        l
    }
}
