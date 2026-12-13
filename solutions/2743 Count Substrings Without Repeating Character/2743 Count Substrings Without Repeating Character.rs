// @desc see:https://leetcode.com/problems/count-substrings-without-repeating-character/description/

impl Solution {
    pub fn number_of_special_substrings(s: String) -> i32 {
        let bytes = s.as_bytes();
        let mut cnt = [0i32; 26];
        let mut j = 0usize;
        let mut ans = 0i32;
        for (i, &b) in bytes.iter().enumerate() {
            let k = (b - b'a') as usize;
            cnt[k] += 1;
            while cnt[k] > 1 {
                cnt[(bytes[j] - b'a') as usize] -= 1;
                j += 1;
            }
            ans += (i - j + 1) as i32;
        }
        ans
    }
}
