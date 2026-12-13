// @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/

impl Solution {
    pub fn max_count(banned: Vec<i32>, n: i32, mut max_sum: i64) -> i32 {
        let n64 = n as i64;
        let mut ban: Vec<i64> = banned
            .into_iter()
            .map(|x| x as i64)
            .filter(|&x| x >= 1 && x <= n64)
            .collect();
        ban.push(0);
        ban.push(n64 + 1);
        ban.sort_unstable();
        ban.dedup();

        let mut ans = 0i64;
        for w in ban.windows(2) {
            let (i, j) = (w[0], w[1]);
            let mut left = 0i64;
            let mut right = j - i - 1;
            while left < right {
                let mid = (left + right + 1) >> 1;
                let sum = ((i + 1 + i + mid) as i128) * (mid as i128) / 2;
                if sum <= max_sum as i128 {
                    left = mid;
                } else {
                    right = mid - 1;
                }
            }
            ans += left;
            max_sum -= (i + 1 + i + left) * left / 2;
            if max_sum <= 0 {
                break;
            }
        }
        ans as i32
    }
}
