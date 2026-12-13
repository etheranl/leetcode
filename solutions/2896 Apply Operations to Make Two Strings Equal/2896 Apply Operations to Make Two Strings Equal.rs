// @desc see:https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/description/

impl Solution {
    pub fn min_operations(s1: String, s2: String, x: i32) -> i32 {
        fn dfs(
            i: isize,
            j: isize,
            idx: &[i32],
            x: i32,
            f: &mut [Vec<i32>],
        ) -> i32 {
            if i > j {
                return 0;
            }
            let (iu, ju) = (i as usize, j as usize);
            if f[iu][ju] != -1 {
                return f[iu][ju];
            }
            let mut res = dfs(i + 1, j - 1, idx, x, f) + x;
            res = res.min(dfs(i + 2, j, idx, x, f) + idx[iu + 1] - idx[iu]);
            res = res.min(dfs(i, j - 2, idx, x, f) + idx[ju] - idx[ju - 1]);
            f[iu][ju] = res;
            res
        }

        let idx: Vec<i32> = s1
            .bytes()
            .zip(s2.bytes())
            .enumerate()
            .filter_map(|(i, (a, b))| if a != b { Some(i as i32) } else { None })
            .collect();
        let m = idx.len();
        if m % 2 == 1 {
            return -1;
        }
        if m == 0 {
            return 0;
        }
        let mut f = vec![vec![-1; m]; m];
        dfs(0, (m - 1) as isize, &idx, x, &mut f)
    }
}
