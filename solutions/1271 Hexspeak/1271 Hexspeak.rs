// @desc see:https://leetcode.com/problems/hexspeak/description/

#[allow(clippy::wrong_self_convention)]
impl Solution {
    pub fn to_hexspeak(num: String) -> String {
        let x: i64 = num.parse::<i64>().unwrap();
        let s = format!("{:X}", x);
        let mut res: Vec<char> = vec![];
        for c in s.chars() {
            match c {
                '0' => res.push('O'),
                '1' => res.push('I'),
                c @ 'A'..='F' => res.push(c),
                _ => return "ERROR".to_string(),
            }
        }
        res.iter().collect()
    }
}
