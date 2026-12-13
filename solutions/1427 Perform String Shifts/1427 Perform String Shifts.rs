// @desc see:https://leetcode.com/problems/perform-string-shifts/description/

impl Solution {
    pub fn string_shift(s: String, shift: Vec<Vec<i32>>) -> String {
        let v: Vec<char> = s.chars().collect();
        let mut res = "".to_string();
        let n = s.len();
        let mut first = 0;
        for x in shift {
            let direction = x[0];
            let amount = x[1];
            if direction == 0 {
                first += amount;
            } else {
                first -= amount;
            }
            if first < 0 {
                first += n as i32;
            }
            first %= n as i32;
        }
        for i in 0..n {
            res.push(v[(first as usize + i) % n]);
        }
        res
    }
}
