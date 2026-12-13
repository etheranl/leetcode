// @desc see:https://leetcode.com/problems/better-compression-of-string/description/

impl Solution {
    pub fn better_compression(compressed: String) -> String {
        let bytes = compressed.as_bytes();
        let n = bytes.len();
        let mut cnt = [0i64; 26];
        let mut i = 0;

        while i < n {
            let c = (bytes[i] - b'a') as usize;
            let mut j = i + 1;
            let mut x = 0i64;
            while j < n && bytes[j].is_ascii_digit() {
                x = x * 10 + (bytes[j] - b'0') as i64;
                j += 1;
            }
            cnt[c] += x;
            i = j;
        }

        let mut ans = String::new();
        for (idx, &count) in cnt.iter().enumerate() {
            if count > 0 {
                ans.push((b'a' + idx as u8) as char);
                ans.push_str(&count.to_string());
            }
        }
        ans
    }
}
