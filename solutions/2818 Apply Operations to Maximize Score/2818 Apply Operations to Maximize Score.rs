// @desc see:https://leetcode.com/problems/apply-operations-to-maximize-score/description/

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i64) -> i64 {
            let mut ans = 1i64;
            a %= MOD;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        fn prime_factors(mut n: i32) -> i32 {
            let mut cnt = 0;
            let mut i = 2;
            while i * i <= n {
                if n % i == 0 {
                    cnt += 1;
                    while n % i == 0 {
                        n /= i;
                    }
                }
                i += 1;
            }
            if n > 1 {
                cnt += 1;
            }
            cnt
        }

        let n = nums.len();
        let scores: Vec<i32> = nums.iter().map(|&x| prime_factors(x)).collect();
        let mut left = vec![-1isize; n];
        let mut right = vec![n as isize; n];
        let mut stk: Vec<usize> = Vec::new();
        for (i, &f) in scores.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if scores[top] < f {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }
        stk.clear();
        for i in (0..n).rev() {
            let f = scores[i];
            while let Some(&top) = stk.last() {
                if scores[top] <= f {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                right[i] = top as isize;
            }
            stk.push(i);
        }

        let mut order: Vec<usize> = (0..n).collect();
        order.sort_unstable_by(|&a, &b| nums[b].cmp(&nums[a]));

        let mut k = k as i64;
        let mut ans = 1i64;
        for i in order {
            let cnt = (i as i64 - left[i] as i64) * (right[i] as i64 - i as i64);
            let take = cnt.min(k);
            ans = ans * qpow(nums[i] as i64, take) % MOD;
            k -= take;
            if k == 0 {
                break;
            }
        }
        ans as i32
    }
}
