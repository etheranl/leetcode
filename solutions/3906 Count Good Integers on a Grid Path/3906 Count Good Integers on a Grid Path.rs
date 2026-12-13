// @desc see:https://leetcode.com/problems/count-good-integers-on-a-grid-path/description/

impl Solution {
    pub fn count_good_integers_on_path(l: i64, r: i64, directions: String) -> i64 {
        let mut key = [false; 16];
        let (mut row, mut col) = (0usize, 0usize);
        key[0] = true;
        for b in directions.bytes() {
            if b == b'D' {
                row += 1;
            } else {
                col += 1;
            }
            key[row * 4 + col] = true;
        }

        fn dfs(
            pos: usize,
            last: usize,
            lim: bool,
            digits: &[u8; 16],
            key: &[bool; 16],
            f: &mut [[i64; 10]; 16],
        ) -> i64 {
            if pos == 16 {
                return 1;
            }
            if !lim && f[pos][last] != -1 {
                return f[pos][last];
            }
            let start = if key[pos] { last } else { 0 };
            let end = if lim { digits[pos] as usize } else { 9 };
            let mut res = 0_i64;
            for d in start..=end {
                let next_last = if key[pos] { d } else { last };
                res += dfs(pos + 1, next_last, lim && d == end, digits, key, f);
            }
            if !lim {
                f[pos][last] = res;
            }
            res
        }

        let calc = |mut x: i64| -> i64 {
            if x < 0 {
                return 0;
            }
            let mut digits = [0u8; 16];
            for i in (0..16).rev() {
                digits[i] = (x % 10) as u8;
                x /= 10;
            }
            let mut f = [[-1_i64; 10]; 16];
            dfs(0, 0, true, &digits, &key, &mut f)
        };

        calc(r) - calc(l - 1)
    }
}
