// @desc see:https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/description/

impl Solution {
    pub fn lex_smallest_negated_perm(n: i32, target: i64) -> Vec<i32> {
        let n_i64 = n as i64;
        let mx = n_i64 * (n_i64 + 1) / 2;
        if target > mx || -target > mx || (mx - target) % 2 != 0 {
            return Vec::new();
        }
        let mut neg_s = (mx - target) / 2;
        let n_usize = n as usize;
        let mut ans = vec![0i32; n_usize];
        let (mut l, mut r) = (0usize, n_usize - 1);
        for x in (1..=n_i64).rev() {
            if neg_s >= x {
                neg_s -= x;
                ans[l] = -(x as i32);
                l += 1;
            } else {
                ans[r] = x as i32;
                r = r.saturating_sub(1);
            }
        }
        ans
    }
}
