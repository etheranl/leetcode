// @desc see:https://leetcode.com/problems/count-numbers-with-unique-digits-ii/description/

impl Solution {
    pub fn number_count(a: i32, b: i32) -> i32 {
        fn count(x: i32) -> i32 {
            let s = x.to_string().into_bytes();
            let mut f = vec![[-1i32; 1 << 10]; s.len()];
            fn dfs(
                pos: usize,
                mask: usize,
                limit: bool,
                s: &[u8],
                f: &mut Vec<[i32; 1 << 10]>,
            ) -> i32 {
                if pos >= s.len() {
                    return if mask != 0 { 1 } else { 0 };
                }
                if !limit && f[pos][mask] != -1 {
                    return f[pos][mask];
                }
                let up = if limit { (s[pos] - b'0') as usize } else { 9 };
                let mut ans = 0;
                for i in 0..=up {
                    if (mask >> i) & 1 == 1 {
                        continue;
                    }
                    let nxt = if mask == 0 && i == 0 {
                        0
                    } else {
                        mask | (1 << i)
                    };
                    ans += dfs(pos + 1, nxt, limit && i == up, s, f);
                }
                if !limit {
                    f[pos][mask] = ans;
                }
                ans
            }
            dfs(0, 0, true, &s, &mut f)
        }
        count(b) - count(a - 1)
    }
}
