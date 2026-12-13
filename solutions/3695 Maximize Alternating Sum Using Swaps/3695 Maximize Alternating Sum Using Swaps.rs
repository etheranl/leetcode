// @desc see:https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>, swaps: Vec<Vec<i32>>) -> i64 {
        let n = nums.len();
        let mut parent: Vec<usize> = (0..n).collect();
        let mut rank = vec![0u32; n];

        let find = |parent: &mut [usize], mut x: usize| -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        };

        for s in swaps {
            let mut a = find(&mut parent, s[0] as usize);
            let mut b = find(&mut parent, s[1] as usize);
            if a != b {
                if rank[a] < rank[b] {
                    std::mem::swap(&mut a, &mut b);
                }
                parent[b] = a;
                if rank[a] == rank[b] {
                    rank[a] += 1;
                }
            }
        }

        let mut sz = vec![0usize; n];
        for i in 0..n {
            let r = find(&mut parent, i);
            sz[r] += 1;
        }

        let mut ans = 0i64;
        let mut groups: HashMap<usize, Vec<i32>> = HashMap::new();
        let mut odds = vec![0usize; n];

        for i in 0..n {
            let r = find(&mut parent, i);
            if sz[r] == 1 {
                if i & 1 == 1 {
                    ans -= nums[i] as i64;
                } else {
                    ans += nums[i] as i64;
                }
            } else {
                if i & 1 == 1 {
                    odds[r] += 1;
                }
                groups.entry(r).or_default().push(nums[i]);
            }
        }

        for (r, mut g) in groups {
            g.sort_unstable();
            let odd = odds[r];
            for &v in &g[..odd] {
                ans -= v as i64;
            }
            for &v in &g[odd..] {
                ans += v as i64;
            }
        }
        ans
    }
}
