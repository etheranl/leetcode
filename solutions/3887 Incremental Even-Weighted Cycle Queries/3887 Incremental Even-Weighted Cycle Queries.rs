// @desc see:https://leetcode.com/problems/incremental-even-weighted-cycle-queries/description/

impl Solution {
    pub fn number_of_edges_added(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut fa: Vec<usize> = (0..n).collect();
        let mut dis = vec![0i32; n];

        fn find(fa: &mut [usize], dis: &mut [i32], mut x: usize) -> usize {
            let mut root = x;
            let mut xor_sum = 0;
            while fa[root] != root {
                xor_sum ^= dis[root];
                root = fa[root];
            }
            while fa[x] != root {
                let next = fa[x];
                let old_dis = dis[x];
                dis[x] = xor_sum;
                xor_sum ^= old_dis;
                fa[x] = root;
                x = next;
            }
            root
        }

        let mut ans = 0;
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            let ru = find(&mut fa, &mut dis, u);
            let rv = find(&mut fa, &mut dis, v);
            if ru == rv {
                if (dis[u] ^ dis[v]) == w {
                    ans += 1;
                }
            } else {
                dis[ru] = w ^ dis[v] ^ dis[u];
                fa[ru] = rv;
                ans += 1;
            }
        }
        ans
    }
}
