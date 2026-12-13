// @desc see:https://leetcode.com/problems/select-k-disjoint-special-substrings/description/

impl Solution {
    pub fn max_substring_length(s: String, k: i32) -> bool {
        if k == 0 {
            return true;
        }
        let n = s.len();
        let mut pos: [Vec<usize>; 26] = std::array::from_fn(|_| Vec::new());
        for (i, &b) in s.as_bytes().iter().enumerate() {
            pos[(b - b'a') as usize].push(i);
        }

        let mut g: [Vec<usize>; 26] = std::array::from_fn(|_| Vec::new());
        for i in 0..26 {
            if pos[i].is_empty() {
                continue;
            }
            let (l, r) = (pos[i][0], *pos[i].last().unwrap());
            for j in 0..26 {
                if j == i || pos[j].is_empty() {
                    continue;
                }
                let idx = pos[j].partition_point(|&x| x < l);
                if idx < pos[j].len() && pos[j][idx] <= r {
                    g[i].push(j);
                }
            }
        }

        fn dfs(
            x: usize,
            pos: &[Vec<usize>; 26],
            g: &[Vec<usize>; 26],
            vis: &mut [bool; 26],
            l: &mut usize,
            r: &mut usize,
        ) {
            vis[x] = true;
            *l = (*l).min(pos[x][0]);
            *r = (*r).max(*pos[x].last().unwrap());
            for &y in &g[x] {
                if !vis[y] {
                    dfs(y, pos, g, vis, l, r);
                }
            }
        }

        let mut intervals = Vec::new();
        for i in 0..26 {
            if pos[i].is_empty() {
                continue;
            }
            let mut vis = [false; 26];
            let (mut l, mut r) = (n, 0usize);
            dfs(i, &pos, &g, &mut vis, &mut l, &mut r);
            if l > 0 || r < n - 1 {
                intervals.push((l, r));
            }
        }

        intervals.sort_unstable_by_key(|x| x.1);
        let mut ans = 0i32;
        let mut pre_r = -1isize;
        for (l, r) in intervals {
            if l as isize > pre_r {
                ans += 1;
                pre_r = r as isize;
            }
        }
        ans >= k
    }
}
