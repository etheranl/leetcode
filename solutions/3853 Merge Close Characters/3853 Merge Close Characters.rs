// @desc see:https://leetcode.com/problems/merge-close-characters/description/

impl Solution {
    pub fn merge_characters(s: String, k: i32) -> String {
        let k = k as usize;
        let mut last = [None::<usize>; 256];
        let mut ans = Vec::with_capacity(s.len());
        for &c in s.as_bytes() {
            let cur = ans.len();
            if let Some(prev) = last[c as usize] {
                if cur - prev <= k {
                    continue;
                }
            }
            ans.push(c);
            last[c as usize] = Some(cur);
        }
        String::from_utf8(ans).unwrap()
    }
}
