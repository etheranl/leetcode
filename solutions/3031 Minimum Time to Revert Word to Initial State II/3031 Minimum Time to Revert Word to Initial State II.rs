// @desc see:https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/description/

struct Hashing {
    p: Vec<i64>,
    h: Vec<i64>,
    md: i64,
}

impl Hashing {
    fn new(word: &[u8], base: i64, md: i64) -> Self {
        let n = word.len();
        let mut p = vec![0i64; n + 1];
        let mut h = vec![0i64; n + 1];
        p[0] = 1;
        for i in 1..=n {
            p[i] = (p[i - 1] * base) % md;
            h[i] = (h[i - 1] * base + (word[i - 1] - b'a') as i64) % md;
        }
        Self { p, h, md }
    }

    fn query(&self, l: usize, r: usize) -> i64 {
        (self.h[r] - self.h[l - 1] * self.p[r - l + 1] % self.md + self.md) % self.md
    }
}

impl Solution {
    pub fn minimum_time_to_initial_state(word: String, k: i32) -> i32 {
        let n = word.len();
        let k = k as usize;
        let hashing = Hashing::new(word.as_bytes(), 13331, 998_244_353);
        for i in (k..n).step_by(k) {
            if hashing.query(1, n - i) == hashing.query(i + 1, n) {
                return (i / k) as i32;
            }
        }
        ((n + k - 1) / k) as i32
    }
}
