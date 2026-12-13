// @desc see:https://leetcode.com/problems/balanced-k-factor-decomposition/description/

impl Solution {
    pub fn min_difference(n: i32, k: i32) -> Vec<i32> {
        let mut divs = Vec::new();
        let mut d = 1;
        while d * d <= n {
            if n % d == 0 {
                divs.push(d);
                if d * d != n {
                    divs.push(n / d);
                }
            }
            d += 1;
        }
        divs.sort_unstable();

        let ku = k as usize;
        let mut cur = i32::MAX;
        let mut ans = Vec::new();
        let mut path = vec![0i32; ku];

        fn dfs(
            idx: usize,
            rem: usize,
            x: i32,
            prev_idx: usize,
            mi: i32,
            mx: i32,
            divs: &[i32],
            cur: &mut i32,
            path: &mut [i32],
            ans: &mut Vec<i32>,
        ) {
            if rem == 1 {
                let d = mx.max(x) - mi.min(x);
                if d < *cur {
                    *cur = d;
                    path[idx] = x;
                    *ans = path.to_vec();
                }
                return;
            }
            for j in prev_idx..divs.len() {
                let y = divs[j];
                let mut pow = 1i64;
                let mut overflow = false;
                for _ in 0..rem {
                    match pow.checked_mul(y as i64) {
                        Some(v) if v <= x as i64 => pow = v,
                        _ => {
                            overflow = true;
                            break;
                        }
                    }
                }
                if overflow {
                    break;
                }
                if x % y == 0 {
                    path[idx] = y;
                    dfs(
                        idx + 1,
                        rem - 1,
                        x / y,
                        j,
                        mi.min(y),
                        mx.max(y),
                        divs,
                        cur,
                        path,
                        ans,
                    );
                }
            }
        }

        dfs(0, ku, n, 0, i32::MAX, 0, &divs, &mut cur, &mut path, &mut ans);
        ans
    }
}
