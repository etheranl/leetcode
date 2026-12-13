// @desc see:https://leetcode.com/problems/longest-mirror-subsequence/description/

impl Solution {
    pub fn longest_mirror_subsequence(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mn = *nums.iter().min().unwrap();
        let mx = *nums.iter().max().unwrap();

        let v = (mx - mn) as usize;
        let m = (n / 2) * v;
        let w = m * 2 + 1;
        const INF: i32 = 1_000_000_000;

        let mut prev = vec![vec![-INF; w]; n];
        for row in &mut prev {
            row[m] = 1;
        }
        let mut prev2: Vec<Vec<i32>> = Vec::new();

        for length in 2..=n {
            let sz = n - length + 1;
            let mut cur = vec![vec![-INF; w]; sz];
            let bound = (length / 2) * v;
            let lo = m - bound;
            let hi = m + bound;

            for i in 0..sz {
                let j = i + length - 1;
                let delta = (nums[i] - nums[j]) as isize;
                cur[i][(m as isize + delta) as usize] = 2;

                for k in lo..=hi {
                    let mut best = cur[i][k].max(prev[i][k]).max(prev[i + 1][k]);
                    let kk = k as isize - delta;
                    if length >= 3 && kk >= 0 && (kk as usize) < w {
                        best = best.max(prev2[i + 1][kk as usize] + 2);
                    }
                    cur[i][k] = best;
                }
            }

            prev2 = prev;
            prev = cur;
        }

        prev[0][m]
    }
}
