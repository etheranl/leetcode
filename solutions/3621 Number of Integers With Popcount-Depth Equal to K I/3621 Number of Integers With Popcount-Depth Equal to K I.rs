// @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/

impl Solution {
    pub fn popcount_depth(n: i64, k: i32) -> i64 {
        if k == 0 {
            return 1;
        }
        let len = (64 - n.leading_zeros()) as usize;
        if k == 1 {
            return (len - 1) as i64;
        }

        const MAX_BITS: usize = 64;
        let mut ncr = [[0i64; MAX_BITS + 1]; MAX_BITS + 1];
        for i in 0..=MAX_BITS {
            for j in 0..=i {
                ncr[i][j] = if j == 0 || j == i {
                    1
                } else {
                    ncr[i - 1][j] + ncr[i - 1][j - 1]
                };
            }
        }

        let mut depth = [0i32; MAX_BITS + 1];
        for i in 2..=MAX_BITS {
            depth[i] = depth[i.count_ones() as usize] + 1;
        }

        let count = |c: usize| -> i64 {
            let mut res = 0i64;
            let mut cnt = 0usize;
            for rem in (0..len).rev() {
                if ((n >> rem) & 1) == 1 {
                    if c >= cnt {
                        let need = c - cnt;
                        if need <= rem {
                            res += ncr[rem][need];
                        }
                    }
                    cnt += 1;
                }
            }
            if cnt == c {
                res += 1;
            }
            res
        };

        let mut ans = 0i64;
        for c in 2..=len {
            if depth[c] == k - 1 {
                ans += count(c);
            }
        }
        ans
    }
}
