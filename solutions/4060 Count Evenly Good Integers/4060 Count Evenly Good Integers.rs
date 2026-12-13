// @desc see:https://leetcode.com/problems/count-evenly-good-integers/description/

impl Solution {
    fn dfs(pos: usize, st: usize, lim: bool, s: &[u8], f: &mut [[[i64; 2]; 2]; 20]) -> i64 {
        if pos >= s.len() {
            return (st ^ 1) as i64;
        }
        let k = usize::from(lim);
        if f[pos][st][k] != -1 {
            return f[pos][st][k];
        }
        let up = if lim { (s[pos] - b'0') as usize } else { 9 };
        let mut res = 0_i64;
        for d in 0..=up {
            res += Self::dfs(pos + 1, (st + ((d & 1) ^ 1)) % 2, lim && d == up, s, f);
        }
        f[pos][st][k] = res;
        res
    }

    fn calc(x: i64) -> i64 {
        if x < 0 {
            return 0;
        }
        let s = x.to_string();
        let mut f = [[[-1_i64; 2]; 2]; 20];
        Self::dfs(0, 0, true, s.as_bytes(), &mut f)
    }

    pub fn count_evenly_good_integers(l: i64, r: i64) -> i64 {
        Self::calc(r) - Self::calc(l - 1)
    }
}
