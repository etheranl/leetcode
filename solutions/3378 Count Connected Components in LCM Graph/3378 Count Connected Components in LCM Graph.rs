// @desc see:https://leetcode.com/problems/count-connected-components-in-lcm-graph/description/

use std::collections::HashSet;

impl Solution {
    pub fn count_components(nums: Vec<i32>, threshold: i32) -> i32 {
        let t = threshold as usize;
        let mut parent: Vec<usize> = (0..=t).collect();
        let mut rank = vec![0usize; t + 1];

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        for &num in &nums {
            if num > threshold {
                continue;
            }
            let u = num as usize;
            let mut j = u;
            while j <= t {
                let mut rx = find(&mut parent, u);
                let mut ry = find(&mut parent, j);
                if rx != ry {
                    if rank[rx] < rank[ry] {
                        std::mem::swap(&mut rx, &mut ry);
                    }
                    parent[ry] = rx;
                    if rank[rx] == rank[ry] {
                        rank[rx] += 1;
                    }
                }
                j += u;
            }
        }

        let mut roots = HashSet::new();
        for num in nums {
            if num > threshold {
                roots.insert(num);
            } else {
                roots.insert(find(&mut parent, num as usize) as i32);
            }
        }
        roots.len() as i32
    }
}
