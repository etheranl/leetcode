// @desc see:https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/

impl Solution {
    pub fn is_decomposable(s: String) -> bool {
        let mut count = 0;
        let mut prev = ' ';
        let mut two = false;
        for c in s.chars() {
            dbg!(c);
            dbg!(count);
            if c == prev {
                count += 1;
            } else {
                if count % 3 == 1 {
                    return false;
                }
                if count % 3 == 2 {
                    if two {
                        return false;
                    } else {
                        two = true;
                    }
                }
                count = 1;
                prev = c;
            }
        }
        if count % 3 == 1 {
            return false;
        }
        if count % 3 == 2 {
            if two {
                return false;
            } else {
                two = true;
            }
        }
        two
    }
}
