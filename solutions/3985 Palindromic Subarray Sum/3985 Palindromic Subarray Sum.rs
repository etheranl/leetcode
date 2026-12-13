// @desc see:https://leetcode.com/problems/palindromic-subarray-sum/description/

impl Solution {
    pub fn get_sum(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut prefix = vec![0i64; n + 1];
        let m = 2 * n + 3;
        let mut t = vec![0i64; m];
        const SENT_L: i64 = i64::MIN;
        const SENT_SEP: i64 = i64::MIN + 1;
        const SENT_R: i64 = i64::MIN + 2;
        t[0] = SENT_L;
        t[1] = SENT_SEP;
        for i in 0..n {
            prefix[i + 1] = prefix[i] + nums[i] as i64;
            t[2 * i + 2] = nums[i] as i64;
            t[2 * i + 3] = SENT_SEP;
        }
        t[2 * n + 2] = SENT_R;

        let mut p = vec![0usize; m];
        let mut c = 0usize;
        let mut r = 0usize;
        let mut ans = 0i64;
        for i in 1..m - 1 {
            if r > i {
                let mirror = 2 * c - i;
                p[i] = (r - i).min(p[mirror]);
            }
            while t[i + 1 + p[i]] == t[i - 1 - p[i]] {
                p[i] += 1;
            }
            if i + p[i] > r {
                c = i;
                r = i + p[i];
            }
            let s = prefix[(i + p[i]) >> 1] - prefix[(i - p[i]) >> 1];
            if s > ans {
                ans = s;
            }
        }
        ans
    }
}
