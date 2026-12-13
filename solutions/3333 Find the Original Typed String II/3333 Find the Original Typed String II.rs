// @desc see:https://leetcode.com/problems/find-the-original-typed-string-ii/description/

impl Solution {
    pub fn possible_string_count(word: String, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let word = word.as_bytes();
        let n = word.len();
        let mut k = k as isize;
        let mut nums = Vec::new();
        let mut ans = 1i64;
        let mut cur = 0usize;

        for i in 0..n {
            cur += 1;
            if i == n - 1 || word[i] != word[i + 1] {
                if cur > 1 {
                    if k > 0 {
                        nums.push(cur - 1);
                    }
                    ans = ans * (cur as i64) % MOD;
                }
                cur = 0;
                k -= 1;
            }
        }

        if k < 1 {
            return ans as i32;
        }

        let k = k as usize;
        let mut f = vec![0i64; k];
        f[0] = 1;
        let mut s = vec![0i64; k + 1];

        for x in nums {
            for j in 0..k {
                s[j + 1] = (s[j] + f[j]) % MOD;
            }
            for j in 0..k {
                let l = j.saturating_sub(x);
                f[j] = (s[j + 1] - s[l] + MOD) % MOD;
            }
        }

        let sum: i64 = f.iter().fold(0i64, |acc, &v| (acc + v) % MOD);
        ((ans - sum + MOD) % MOD) as i32
    }
}
