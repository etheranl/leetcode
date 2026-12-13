// @desc see:https://leetcode.com/problems/find-root-of-a-colored-tree/description/

impl Solution {
    pub fn find_colored_root(edges: Vec<Vec<i32>>, colors: String) -> i32 {
        let color_id = |b: u8| -> usize {
            match b {
                b'W' => 0,
                b'R' => 1,
                _ => 2,
            }
        };

        let cb = colors.as_bytes();
        let n = cb.len();
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            g[u].push(v);
            g[v].push(u);
        }

        let mut ans = -1i32;
        for (u, vs) in g.iter().enumerate() {
            if vs.len() > 3 {
                return -1;
            }
            let mut cnt = [0usize; 3];
            for &v in vs {
                cnt[color_id(cb[v])] += 1;
            }
            let c = color_id(cb[u]);
            if cnt[c] > 0 || cnt[(c + 2) % 3] > 1 {
                return -1;
            }
            if vs.len() < 3 && cnt[(c + 2) % 3] == 0 {
                ans = u as i32;
            }
        }
        ans
    }
}
