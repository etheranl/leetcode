// @desc see:https://leetcode.com/problems/remove-k-balanced-substrings/description/

impl Solution {
    pub fn remove_substring(s: String, k: i32) -> String {
        let k = k as usize;
        let mut stk: Vec<(u8, usize)> = Vec::new();
        for c in s.bytes() {
            if let Some(top) = stk.last_mut() {
                if top.0 == c {
                    top.1 += 1;
                } else {
                    stk.push((c, 1));
                }
            } else {
                stk.push((c, 1));
            }
            let len = stk.len();
            if c == b')' && len > 1 && stk[len - 1].1 == k && stk[len - 2].1 >= k {
                stk.pop();
                stk[len - 2].1 -= k;
                if stk[len - 2].1 == 0 {
                    stk.pop();
                }
            }
        }
        let mut res = Vec::new();
        for (ch, count) in stk {
            res.resize(res.len() + count, ch);
        }
        String::from_utf8(res).unwrap()
    }
}
