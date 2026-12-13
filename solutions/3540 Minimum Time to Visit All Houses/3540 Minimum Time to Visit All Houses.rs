// @desc see:https://leetcode.com/problems/minimum-time-to-visit-all-houses/description/

impl Solution {
    pub fn min_total_time(forward: Vec<i32>, backward: Vec<i32>, queries: Vec<i32>) -> i64 {
        let n = forward.len();
        let mut p_fwd = vec![0i64; 2 * n + 1];
        let mut p_bwd = vec![0i64; 2 * n + 1];
        for i in 0..2 * n {
            let idx = if i < n { i } else { i - n };
            p_fwd[i + 1] = p_fwd[i] + forward[idx] as i64;
            p_bwd[i + 1] = p_bwd[i] + backward[idx] as i64;
        }

        let mut ans = 0i64;
        let mut prev = 0usize;
        for q in queries {
            let q = q as usize;
            if prev > q {
                ans += (p_fwd[q + n] - p_fwd[prev]).min(p_bwd[prev + 1] - p_bwd[q + 1]);
            } else if prev < q {
                ans += (p_fwd[q] - p_fwd[prev]).min(p_bwd[prev + n + 1] - p_bwd[q + 1]);
            }
            prev = q;
        }
        ans
    }
}
