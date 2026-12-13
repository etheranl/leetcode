// @desc see:https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/description/

use std::collections::HashSet;

impl Solution {
    pub fn minimum_beautiful_substrings(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut pow5 = HashSet::new();
        let mut x = 1i64;
        while x < (1i64 << n) {
            pow5.insert(x);
            x *= 5;
        }

        let mut f = vec![-1i32; n + 1];

        fn dfs(
            i: usize,
            bytes: &[u8],
            pow5: &HashSet<i64>,
            f: &mut [i32],
        ) -> i32 {
            let n = bytes.len();
            if i >= n {
                return 0;
            }
            if bytes[i] == b'0' {
                return (n + 1) as i32;
            }
            if f[i] != -1 {
                return f[i];
            }
            let mut res = (n + 1) as i32;
            let mut val = 0i64;
            for j in i..n {
                val = (val << 1) | ((bytes[j] - b'0') as i64);
                if pow5.contains(&val) {
                    res = res.min(1 + dfs(j + 1, bytes, pow5, f));
                }
            }
            f[i] = res;
            res
        }

        let ans = dfs(0, bytes, &pow5, &mut f);
        if ans > n as i32 { -1 } else { ans }
    }
}
