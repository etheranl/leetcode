// @desc see:https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/description/

impl Solution {
    pub fn count_no_zero_pairs(n: i64) -> i64 {
        let s = n.to_string();
        let bytes = s.as_bytes();
        let m = bytes.len();
        let mut digits = vec![0usize; m + 1];
        for i in 0..m {
            digits[i] = (bytes[m - 1 - i] - b'0') as usize;
        }

        let mut dp = [[[0i64; 2]; 2]; 2];
        dp[0][1][1] = 1;

        for (pos, &target) in digits.iter().enumerate() {
            let mut ndp = [[[0i64; 2]; 2]; 2];
            for carry in 0..=1 {
                for alive_a in 0..=1 {
                    for alive_b in 0..=1 {
                        let ways = dp[carry][alive_a][alive_b];
                        if ways == 0 {
                            continue;
                        }
                        let mut a_opts = [(0usize, 0usize); 10];
                        let mut a_len = 0;
                        if alive_a == 1 {
                            for d in 1..=9 {
                                a_opts[a_len] = (d, 1);
                                a_len += 1;
                            }
                            if pos > 0 {
                                a_opts[a_len] = (0, 0);
                                a_len += 1;
                            }
                        } else {
                            a_opts[0] = (0, 0);
                            a_len = 1;
                        }

                        let mut b_opts = [(0usize, 0usize); 10];
                        let mut b_len = 0;
                        if alive_b == 1 {
                            for d in 1..=9 {
                                b_opts[b_len] = (d, 1);
                                b_len += 1;
                            }
                            if pos > 0 {
                                b_opts[b_len] = (0, 0);
                                b_len += 1;
                            }
                        } else {
                            b_opts[0] = (0, 0);
                            b_len = 1;
                        }

                        for &(da, na) in &a_opts[..a_len] {
                            for &(db, nb) in &b_opts[..b_len] {
                                let sum = da + db + carry;
                                if sum % 10 != target {
                                    continue;
                                }
                                let ncarry = sum / 10;
                                ndp[ncarry][na][nb] += ways;
                            }
                        }
                    }
                }
            }
            dp = ndp;
        }

        dp[0][0][0]
    }
}
