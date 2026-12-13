// @desc see:https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/description/

impl Solution {
    pub fn minimum_relative_losses(mut prices: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = prices.len();
        prices.sort_unstable();
        let mut s = vec![0i64; n + 1];
        for (i, &x) in prices.iter().enumerate() {
            s[i + 1] = s[i] + x as i64;
        }
        queries
            .into_iter()
            .map(|q| {
                let k = q[0];
                let m = q[1] as usize;
                let mut l = 0;
                let mut r = prices.partition_point(|&p| p <= k).min(m);
                let k64 = k as i64;
                while l < r {
                    let mid = (l + r) >> 1;
                    let right = m - mid;
                    if (prices[mid] as i64) < 2 * k64 - (prices[n - right] as i64) {
                        l = mid + 1;
                    } else {
                        r = mid;
                    }
                }
                let right = m - l;
                s[l] + 2 * k64 * (right as i64) - (s[n] - s[n - right])
            })
            .collect()
    }
}
