// @desc see:https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/description/

impl Solution {
    pub fn count_distinct_strings(s: String, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ans = 1i64;
        let steps = s.len() - k as usize + 1;
        for _ in 0..steps {
            ans = (ans * 2) % MOD;
        }
        ans as i32
    }
}
