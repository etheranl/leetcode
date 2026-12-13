// @desc see:https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/description/

impl Solution {
    pub fn is_valid(s: String) -> bool {
        let mut stack = Vec::new();
        let mut iter = s.bytes();
        let mut tail = 0;

        loop {
            match iter.next() {
                Some(b'a') => {
                    stack.push(tail);
                    tail = b'b';

                    continue;
                }
                value => {
                    if value.unwrap_or_default() != tail {
                        return false;
                    }
                }
            }

            // Continuation.

            match stack.last_mut() {
                None => return true,
                Some(frame) => {
                    if (*frame & 0x80) == 0 {
                        *frame |= 0x80;
                        tail = b'c';
                    } else {
                        tail = *frame & 0x7f;
                        stack.pop();
                    }
                }
            }
        }
    }
}
