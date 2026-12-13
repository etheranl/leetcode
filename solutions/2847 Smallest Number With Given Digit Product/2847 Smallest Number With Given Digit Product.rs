// @desc see:https://leetcode.com/problems/smallest-number-with-given-digit-product/description/

impl Solution {
    pub fn smallest_number(mut n: i64) -> String {
        let mut cnt = [0usize; 10];
        for i in (2..=9).rev() {
            while n % i == 0 {
                cnt[i as usize] += 1;
                n /= i;
            }
        }
        if n != 1 {
            return "-1".to_string();
        }
        let mut ans = String::new();
        for i in 2..10 {
            for _ in 0..cnt[i] {
                ans.push((b'0' + i as u8) as char);
            }
        }
        if ans.is_empty() {
            "1".to_string()
        } else {
            ans
        }
    }
}
