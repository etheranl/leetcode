// @desc see:https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/description/

impl Solution {
    pub fn minimum_time_to_initial_state(word: String, k: i32) -> i32 {
        let n = word.len();
        let k = k as usize;
        let b = word.as_bytes();
        for i in (k..n).step_by(k) {
            if b[i..] == b[..n - i] {
                return (i / k) as i32;
            }
        }
        ((n + k - 1) / k) as i32
    }
}
