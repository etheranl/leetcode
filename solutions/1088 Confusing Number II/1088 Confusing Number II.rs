// @desc see:https://leetcode.com/problems/confusing-number-ii/description/

impl Solution {
    pub fn confusing_number_ii(n: i32) -> i32 {
        const ROT: [i32; 10] = [0, 1, -1, -1, -1, -1, 9, -1, 8, 6];
        let s = n.to_string();
        let bytes = s.as_bytes();

        fn check(mut x: i64) -> bool {
            let orig = x;
            let mut y = 0i64;
            while x > 0 {
                let v = (x % 10) as usize;
                y = y * 10 + ROT[v] as i64;
                x /= 10;
            }
            orig != y
        }

        fn dfs(pos: usize, limit: bool, x: i64, bytes: &[u8]) -> i32 {
            if pos >= bytes.len() {
                return i32::from(check(x));
            }
            let up = if limit { (bytes[pos] - b'0') as i32 } else { 9 };
            let mut ans = 0;
            for i in 0..=up {
                if ROT[i as usize] != -1 {
                    ans += dfs(pos + 1, limit && i == up, x * 10 + i as i64, bytes);
                }
            }
            ans
        }

        dfs(0, true, 0, bytes)
    }
}
