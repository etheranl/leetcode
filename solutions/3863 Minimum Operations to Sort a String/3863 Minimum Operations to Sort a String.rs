// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-a-string/description/

impl Solution {
    pub fn min_operations(s: String) -> i32 {
        let b = s.as_bytes();
        let n = b.len();
        if b.windows(2).all(|w| w[0] <= w[1]) {
            return 0;
        }
        if n == 2 {
            return -1;
        }
        let mn = *b.iter().min().unwrap();
        let mx = *b.iter().max().unwrap();
        if b[0] == mn || b[n - 1] == mx {
            return 1;
        }
        if b[1..n - 1].iter().any(|&c| c == mn || c == mx) {
            return 2;
        }
        3
    }
}
