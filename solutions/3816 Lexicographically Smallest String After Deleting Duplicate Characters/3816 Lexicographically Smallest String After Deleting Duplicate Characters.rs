// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/

impl Solution {
    pub fn lex_smallest_after_deletion(s: String) -> String {
        let bytes = s.as_bytes();
        let mut cnt = [0usize; 26];
        for &b in bytes {
            cnt[(b - b'a') as usize] += 1;
        }
        let mut stk: Vec<u8> = Vec::with_capacity(bytes.len());
        for &b in bytes {
            while let Some(&top) = stk.last() {
                if top > b && cnt[(top - b'a') as usize] > 1 {
                    cnt[(top - b'a') as usize] -= 1;
                    stk.pop();
                } else {
                    break;
                }
            }
            stk.push(b);
        }
        while let Some(&top) = stk.last() {
            if cnt[(top - b'a') as usize] > 1 {
                cnt[(top - b'a') as usize] -= 1;
                stk.pop();
            } else {
                break;
            }
        }
        String::from_utf8(stk).unwrap()
    }
}
