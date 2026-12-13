// @desc see:https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/description/

impl Solution {
    pub fn max_gcd_sum(nums: Vec<i32>, k: i32) -> i64 {
        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let n = nums.len();
        let k = k as usize;
        let mut s = vec![0i64; n + 1];
        for i in 0..n {
            s[i + 1] = s[i] + nums[i] as i64;
        }
        let mut f: Vec<(usize, i32)> = Vec::new();
        let mut ans = 0i64;
        for (i, &num) in nums.iter().enumerate() {
            let mut g: Vec<(usize, i32)> = Vec::new();
            for &(j, x) in &f {
                let y = gcd(x, num);
                if g.last().map_or(true, |last| last.1 != y) {
                    g.push((j, y));
                }
            }
            f = g;
            f.push((i, num));
            for &(j, x) in &f {
                if i + 1 - j >= k {
                    ans = ans.max((s[i + 1] - s[j]) * x as i64);
                }
            }
        }
        ans
    }
}
