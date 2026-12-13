// @desc see:https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/description/

impl Solution {
    pub fn min_inversions(words: Vec<String>, target: Vec<i32>) -> i32 {
        struct Node {
            son: [Option<usize>; 10],
            pos: i32,
        }

        fn calc_inversions(a: &[i32], b: &[i32]) -> i32 {
            let (n, m) = (a.len(), b.len());
            let (mut i, mut j, mut inv) = (0usize, 0usize, 0i32);
            while i < n && j < m {
                if a[i] > b[j] {
                    inv += (n - i) as i32;
                    j += 1;
                } else {
                    i += 1;
                }
            }
            inv
        }

        fn dfs(u_idx: usize, nodes: &[Node], ans: &mut i32) -> Vec<i32> {
            let mut a: Vec<Vec<i32>> = Vec::new();
            for son in nodes[u_idx].son {
                if let Some(child_idx) = son {
                    a.push(dfs(child_idx, nodes, ans));
                }
            }

            let m = a.len();
            let mut inv = vec![vec![0i32; m]; m];
            for i in 0..m {
                for j in 0..m {
                    if j != i {
                        inv[i][j] = calc_inversions(&a[i], &a[j]);
                    }
                }
            }

            let u = 1usize << m;
            let mut sum_inv = vec![vec![0i32; u]; m];
            for j in 0..m {
                for i in 0..m {
                    let high_bit = 1usize << i;
                    for mask in 0..high_bit {
                        sum_inv[j][high_bit | mask] = sum_inv[j][mask] + inv[i][j];
                    }
                }
            }

            let mut f = vec![i32::MAX / 4; u];
            f[0] = 0;
            for s in 0..u {
                let fs = f[s];
                for j in 0..m {
                    if ((s >> j) & 1) == 0 {
                        let ns = s | (1usize << j);
                        f[ns] = f[ns].min(fs + sum_inv[j][s]);
                    }
                }
            }
            *ans += f[u - 1];

            let mut res = Vec::new();
            let cur_pos = nodes[u_idx].pos;
            if cur_pos > 0 {
                res.push(cur_pos);
            }
            for sub in a {
                if cur_pos > 0 {
                    *ans += sub.partition_point(|&x| x < cur_pos) as i32;
                }
                res.extend_from_slice(&sub);
            }

            res.sort_unstable();
            res
        }

        let n = target.len();
        let mut pos = vec![0i32; n];
        for (i, &x) in target.iter().enumerate() {
            pos[x as usize] = i as i32;
        }

        let mut nodes = vec![Node { son: [None; 10], pos: 0 }];
        for (i, word) in words.iter().enumerate() {
            let mut cur = 0usize;
            for &b in word.as_bytes() {
                let ch = (b - b'a') as usize;
                let nxt = if let Some(idx) = nodes[cur].son[ch] {
                    idx
                } else {
                    let idx = nodes.len();
                    nodes.push(Node { son: [None; 10], pos: 0 });
                    nodes[cur].son[ch] = Some(idx);
                    idx
                };
                cur = nxt;
            }
            nodes[cur].pos = pos[i] + 1;
        }

        let mut ans = 0i32;
        dfs(0, &nodes, &mut ans);
        ans
    }
}
