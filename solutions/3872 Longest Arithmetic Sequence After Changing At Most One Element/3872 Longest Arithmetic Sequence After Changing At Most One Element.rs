// @desc see:https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/

impl Solution {
    pub fn longest_arithmetic(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        if n <= 2 {
            return n as i32;
        }
        let mut d = vec![0i64; n];
        for i in 1..n {
            d[i] = nums[i] as i64 - nums[i - 1] as i64;
        }

        let mut f = vec![2usize; n];
        let mut g = vec![2usize; n];
        f[0] = 1;
        g[n - 1] = 1;

        for i in 2..n {
            if d[i] == d[i - 1] {
                f[i] = f[i - 1] + 1;
            }
        }
        for i in (0..n - 2).rev() {
            if d[i + 1] == d[i + 2] {
                g[i] = g[i + 1] + 1;
            }
        }

        let mut ans = 3usize;
        for i in 0..n {
            ans = ans.max(f[i]).max(g[i]);
            if i > 0 {
                ans = ans.max(f[i - 1] + 1);
            }
            if i + 1 < n {
                ans = ans.max(g[i + 1] + 1);
            }
            if i > 0 && i + 1 < n {
                let diff = nums[i + 1] as i64 - nums[i - 1] as i64;
                if diff % 2 == 0 {
                    let half = diff / 2;
                    let mut k = 3;
                    if i > 1 && half == d[i - 1] {
                        k += f[i - 1] - 1;
                    }
                    if i + 2 < n && half == d[i + 2] {
                        k += g[i + 1] - 1;
                    }
                    ans = ans.max(k);
                }
            }
        }
        ans as i32
    }
}
