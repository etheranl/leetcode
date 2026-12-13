// @desc see:https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/description/

impl Solution {
    pub fn minimum_lines(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len();
        let mut f = vec![0i32; 1 << n];

        fn dfs(state: usize, n: usize, points: &[Vec<i32>], f: &mut [i32]) -> i32 {
            if state == (1 << n) - 1 {
                return 0;
            }
            if f[state] > 0 {
                return f[state];
            }
            let mut ans = i32::MAX / 2;
            for i in 0..n {
                if (state >> i) & 1 == 0 {
                    for j in (i + 1)..n {
                        let mut nxt = state | (1 << i) | (1 << j);
                        let (x1, y1) = (points[i][0], points[i][1]);
                        let (x2, y2) = (points[j][0], points[j][1]);
                        for k in (j + 1)..n {
                            if (nxt >> k) & 1 == 0 {
                                let (x3, y3) = (points[k][0], points[k][1]);
                                if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1) {
                                    nxt |= 1 << k;
                                }
                            }
                        }
                        ans = ans.min(dfs(nxt, n, points, f) + 1);
                    }
                    if i == n - 1 {
                        ans = ans.min(dfs(state | (1 << i), n, points, f) + 1);
                    }
                }
            }
            f[state] = ans;
            ans
        }

        dfs(0, n, &points, &mut f)
    }
}
