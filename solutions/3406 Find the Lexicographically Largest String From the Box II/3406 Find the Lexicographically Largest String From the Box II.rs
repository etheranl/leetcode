// @desc see:https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/

impl Solution {
    pub fn answer_string(word: String, num_friends: i32) -> String {
        if num_friends == 1 {
            return word;
        }
        let s = word.as_bytes();
        let n = s.len();
        let (mut i, mut j, mut k) = (0usize, 1usize, 0usize);
        while j + k < n {
            if s[i + k] == s[j + k] {
                k += 1;
            } else if s[i + k] < s[j + k] {
                i += k + 1;
                k = 0;
                if i >= j {
                    j = i + 1;
                }
            } else {
                j += k + 1;
                k = 0;
            }
        }
        let max_len = n - num_friends as usize + 1;
        let end = n.min(i + max_len);
        word[i..end].to_string()
    }
}
