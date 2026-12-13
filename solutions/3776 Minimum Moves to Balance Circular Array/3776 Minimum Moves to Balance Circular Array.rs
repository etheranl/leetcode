// @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array/description/

impl Solution {
    pub fn min_moves(balance: Vec<i32>) -> i64 {
        let sum: i64 = balance.iter().map(|&b| b as i64).sum();
        if sum < 0 {
            return -1;
        }

        let n = balance.len();
        let mut mn = balance[0];
        let mut idx = 0;
        for (i, &b) in balance.iter().enumerate().skip(1) {
            if b < mn {
                mn = b;
                idx = i;
            }
        }
        if mn >= 0 {
            return 0;
        }

        let mut need = -(mn as i64);
        let mut ans = 0i64;
        for j in 1..n {
            let a = balance[(idx + n - j) % n] as i64;
            let b = balance[(idx + j) % n] as i64;
            let c1 = a.min(need);
            need -= c1;
            ans += c1 * j as i64;
            let c2 = b.min(need);
            need -= c2;
            ans += c2 * j as i64;
            if need == 0 {
                break;
            }
        }
        ans
    }
}
