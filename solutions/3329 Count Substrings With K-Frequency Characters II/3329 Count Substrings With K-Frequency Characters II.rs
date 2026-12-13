// @desc see:https://leetcode.com/problems/count-substrings-with-k-frequency-characters-ii/description/

impl Solution {
    pub fn number_of_substrings(s: String, k: i32) -> i64 {
        let s = s.as_bytes();
        let mut l = 0usize;
        let mut cnt = [0i32; 26];
        let mut ans = 0i64;
        for &c in s {
            let idx = (c - b'a') as usize;
            cnt[idx] += 1;
            while cnt[idx] >= k {
                cnt[(s[l] - b'a') as usize] -= 1;
                l += 1;
            }
            ans += l as i64;
        }
        ans
    }
}
