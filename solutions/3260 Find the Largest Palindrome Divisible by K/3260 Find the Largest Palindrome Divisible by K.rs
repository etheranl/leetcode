// @desc see:https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/description/

impl Solution {
    pub fn largest_palindrome(n: i32, k: i32) -> String {
        let n = n as usize;
        let k = k as usize;
        let m = (n + 1) / 2;

        let mut pow10 = vec![0usize; n];
        pow10[0] = 1 % k;
        for i in 1..n {
            pow10[i] = (pow10[i - 1] * 10) % k;
        }

        let mut w = vec![0usize; m];
        for i in 0..m {
            let j = n - 1 - i;
            w[i] = if i == j {
                pow10[n - 1 - i]
            } else {
                (pow10[n - 1 - i] + pow10[i]) % k
            };
        }

        let mut can = vec![vec![false; k]; m + 1];
        can[m][0] = true;
        for i in (0..m).rev() {
            let lo = if i == 0 { 1 } else { 0 };
            for r in 0..k {
                for d in lo..=9 {
                    if can[i + 1][(r + w[i] * d) % k] {
                        can[i][r] = true;
                        break;
                    }
                }
            }
        }

        let mut ans = vec![b'0'; n];
        let mut r = 0;
        for i in 0..m {
            let lo = if i == 0 { 1 } else { 0 };
            for d in (lo..=9).rev() {
                let nr = (r + w[i] * d) % k;
                if can[i + 1][nr] {
                    let ch = b'0' + d as u8;
                    ans[i] = ch;
                    ans[n - 1 - i] = ch;
                    r = nr;
                    break;
                }
            }
        }
        String::from_utf8(ans).unwrap()
    }
}
