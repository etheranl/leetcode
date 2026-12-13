// @desc see:https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/

impl Solution {
    pub fn count_substrings(s: String) -> i64 {
        let b = s.as_bytes();
        let n = b.len();
        let mut result = 0i64;

        for (i, &ch) in b.iter().enumerate() {
            let d = ch - b'0';
            if d == 1 || d == 2 || d == 5 {
                result += (i + 1) as i64;
            }
        }

        let mut cnt3 = [1i64, 0, 0];
        let mut rem = 0usize;
        for &ch in b {
            let d = (ch - b'0') as usize;
            rem = (rem + d) % 3;
            if d == 3 || d == 6 {
                result += cnt3[rem];
            }
            cnt3[rem] += 1;
        }

        let mut cnt9 = [0i64; 9];
        cnt9[0] = 1;
        rem = 0;
        for &ch in b {
            let d = (ch - b'0') as usize;
            rem = (rem + d) % 9;
            if d == 9 {
                result += cnt9[rem];
            }
            cnt9[rem] += 1;
        }

        for i in 0..n {
            if b[i] == b'4' {
                result += 1;
                if i >= 1 && ((b[i - 1] - b'0') * 10 + 4) % 4 == 0 {
                    result += i as i64;
                }
            }
        }

        for i in 0..n {
            if b[i] == b'8' {
                result += 1;
                if i >= 1 {
                    let v2 = (b[i - 1] - b'0') as i32 * 10 + 8;
                    if v2 % 8 == 0 {
                        result += 1;
                    }
                    if i >= 2 && ((b[i - 2] - b'0') as i32 * 100 + v2) % 8 == 0 {
                        result += (i - 1) as i64;
                    }
                }
            }
        }

        let mut cnt7 = [0i64; 7];
        let mut base = 1usize;
        rem = 0;
        for &ch in b.iter().rev() {
            let d = (ch - b'0') as usize;
            rem = (rem + base * d) % 7;
            result += cnt7[rem];
            if d == 7 {
                result += 1;
                cnt7[rem] += 1;
            }
            base = (base * 10) % 7;
        }

        result
    }
}
