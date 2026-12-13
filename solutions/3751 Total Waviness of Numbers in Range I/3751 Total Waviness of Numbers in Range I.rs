// @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/description/

impl Solution {
    pub fn total_waviness(num1: i32, num2: i32) -> i32 {
        fn waviness(mut x: i32) -> i32 {
            let mut digits = [0i32; 12];
            let mut m = 0;
            while x > 0 {
                digits[m] = x % 10;
                x /= 10;
                m += 1;
            }
            if m < 3 {
                return 0;
            }
            let mut s = 0;
            for i in 1..m - 1 {
                if (digits[i] > digits[i - 1] && digits[i] > digits[i + 1])
                    || (digits[i] < digits[i - 1] && digits[i] < digits[i + 1])
                {
                    s += 1;
                }
            }
            s
        }

        (num1..=num2).map(waviness).sum()
    }
}
