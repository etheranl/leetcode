// @desc see:https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/description/

impl Solution {
    pub fn maximum_subsequence_count(text: String, pattern: String) -> i64 {
        let [left, right] = pattern.into_bytes().try_into().ok().unwrap();
        let mut left_count = 0_u64;
        let mut right_count = 0_u64;
        let mut result = 0;

        for c in text.into_bytes() {
            result += left_count * u64::from(c == right);
            left_count += u64::from(c == left);
            right_count += u64::from(c == right);
        }

        (result + left_count.max(right_count)) as _
    }
}
