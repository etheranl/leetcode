// @desc see:https://leetcode.com/problems/find-the-k-th-lucky-number/description/

impl Solution {
    pub fn kth_lucky_number(k: i32) -> String {
        let mut k = k as i64;
        let mut n = 1u32;
        while k > (1i64 << n) {
            k -= 1i64 << n;
            n += 1;
        }
        let mut ans = String::with_capacity(n as usize);
        while n > 0 {
            n -= 1;
            let half = 1i64 << n;
            if k <= half {
                ans.push('4');
            } else {
                ans.push('7');
                k -= half;
            }
        }
        ans
    }
}
