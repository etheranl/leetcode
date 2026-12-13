// @desc see:https://leetcode.com/problems/number-of-single-divisor-triplets/description/

impl Solution {
    pub fn single_divisor_triplet(nums: Vec<i32>) -> i64 {
        let mut cnt = [0i64; 101];
        for x in nums {
            cnt[x as usize] += 1;
        }
        let f = |a: usize, b: usize| -> i32 { i32::from(a % b == 0) };
        let mut ans = 0i64;
        for a in 1..=100 {
            if cnt[a] == 0 {
                continue;
            }
            for b in 1..=100 {
                if cnt[b] == 0 {
                    continue;
                }
                for c in 1..=100 {
                    if cnt[c] == 0 {
                        continue;
                    }
                    let s = a + b + c;
                    if f(s, a) + f(s, b) + f(s, c) == 1 {
                        if a == b {
                            ans += cnt[a] * (cnt[a] - 1) * cnt[c];
                        } else if a == c {
                            ans += cnt[a] * (cnt[a] - 1) * cnt[b];
                        } else if b == c {
                            ans += cnt[b] * (cnt[b] - 1) * cnt[a];
                        } else {
                            ans += cnt[a] * cnt[b] * cnt[c];
                        }
                    }
                }
            }
        }
        ans
    }
}
