// @desc see:https://leetcode.com/problems/evaluate-valid-expressions/description/

impl Solution {
    pub fn evaluate_expression(expression: String) -> i64 {
        fn parse(s: &[u8], i: usize) -> (i64, usize) {
            if s[i].is_ascii_digit() || s[i] == b'-' {
                let mut j = i;
                if s[j] == b'-' {
                    j += 1;
                }
                while j < s.len() && s[j].is_ascii_digit() {
                    j += 1;
                }
                let num = std::str::from_utf8(&s[i..j])
                    .unwrap()
                    .parse::<i64>()
                    .unwrap();
                return (num, j);
            }
            let mut j = i;
            while s[j] != b'(' {
                j += 1;
            }
            let op = &s[i..j];
            j += 1;
            let (val1, next_j1) = parse(s, j);
            j = next_j1 + 1;
            let (val2, next_j2) = parse(s, j);
            j = next_j2 + 1;
            let res = match op {
                b"add" => val1 + val2,
                b"sub" => val1 - val2,
                b"mul" => val1 * val2,
                b"div" => val1 / val2,
                _ => unreachable!(),
            };
            (res, j)
        }

        parse(expression.as_bytes(), 0).0
    }
}
