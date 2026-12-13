// @desc see:https://leetcode.com/problems/longest-special-path-ii/description/

impl Solution {
    pub fn longest_special_path(edges: Vec<Vec<i32>>, nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            adj[u].push((v, w));
            adj[v].push((u, w));
        }

        let max_val = *nums.iter().max().unwrap_or(&0) as usize;
        let mut last_depth = vec![-1isize; max_val + 1];
        let mut prefix = vec![0i32; n];

        let mut max_len = -1i32;
        let mut min_nodes = i32::MAX;

        enum Frame {
            Enter {
                u: usize,
                p: usize,
                d: isize,
                l0: isize,
                l1: isize,
                dist: i32,
            },
            Exit {
                val: usize,
                prev_d: isize,
            },
        }

        let mut stk = Vec::with_capacity(2 * n);
        stk.push(Frame::Enter {
            u: 0,
            p: usize::MAX,
            d: 0,
            l0: -1,
            l1: -1,
            dist: 0,
        });

        while let Some(frame) = stk.pop() {
            match frame {
                Frame::Exit { val, prev_d } => {
                    last_depth[val] = prev_d;
                }
                Frame::Enter {
                    u,
                    p,
                    d,
                    l0,
                    l1,
                    dist,
                } => {
                    prefix[d as usize] = dist;
                    let val = nums[u] as usize;
                    let prev_d = last_depth[val];
                    last_depth[val] = d;

                    let (mut nl0, mut nl1) = (l0, l1);
                    if prev_d > nl0 {
                        nl1 = nl0;
                        nl0 = prev_d;
                    } else if prev_d > nl1 {
                        nl1 = prev_d;
                    }

                    let len = dist - prefix[(nl1 + 1) as usize];
                    let nodes = (d - nl1) as i32;
                    if len > max_len || (len == max_len && nodes < min_nodes) {
                        max_len = len;
                        min_nodes = nodes;
                    }

                    stk.push(Frame::Exit { val, prev_d });
                    for &(v, w) in &adj[u] {
                        if v != p {
                            stk.push(Frame::Enter {
                                u: v,
                                p: u,
                                d: d + 1,
                                l0: nl0,
                                l1: nl1,
                                dist: dist + w,
                            });
                        }
                    }
                }
            }
        }

        vec![max_len, min_nodes]
    }
}
