// @desc see:https://leetcode.com/problems/ternary-expression-parser/description/

impl Solution {
    pub fn parse_ternary(expression: String) -> String {
        let expression: Vec<char> = expression.chars().collect();
        Self::parse(&expression).iter().copied().collect()
    }

    fn parse(expression: &[char]) -> &[char] {
        let n = expression.len();
        if n == 1 {
            expression
        } else {
            let mut count = 1;
            for i in 2..n {
                if expression[i] == '?' {
                    count += 1;
                    continue;
                }
                if expression[i] == ':' {
                    count -= 1;
                    if count == 0 {
                        return if expression[0] == 'T' {
                            Self::parse(&expression[2..i])
                        } else {
                            Self::parse(&expression[i + 1..])
                        };
                    }
                }
            }
            &[]
        }
    }
}
