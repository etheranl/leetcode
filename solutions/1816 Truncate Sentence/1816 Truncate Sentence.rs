// @desc see:https://leetcode.com/problems/truncate-sentence/description/

impl Solution {
    pub fn truncate_sentence(s: String, k: i32) -> String {
        let mut s = s;
        let bytes = s.as_bytes();
        let mut i = 0;
        let mut k = k;

        while let Some(&c) = bytes.get(i) {
            if c == b' ' {
                k -= 1;

                if k == 0 {
                    s.truncate(i);

                    break;
                }
            }

            i += 1;
        }

        s
    }
}
