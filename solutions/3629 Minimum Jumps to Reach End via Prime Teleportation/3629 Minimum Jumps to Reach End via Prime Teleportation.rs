// @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/

use std::collections::HashMap;
use std::sync::OnceLock;

impl Solution {
    pub fn min_jumps(nums: Vec<i32>) -> i32 {
        static SPF: OnceLock<Vec<u32>> = OnceLock::new();
        let spf = SPF.get_or_init(|| {
            const MX: usize = 1_000_001;
            let mut spf = vec![0u32; MX];
            for i in 2..MX {
                if spf[i] == 0 {
                    spf[i] = i as u32;
                    if i * i < MX {
                        let mut j = i * i;
                        while j < MX {
                            if spf[j] == 0 {
                                spf[j] = i as u32;
                            }
                            j += i;
                        }
                    }
                }
            }
            spf
        });

        let n = nums.len();
        if n <= 1 {
            return 0;
        }

        let mut g: HashMap<usize, Vec<usize>> = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            let mut t = x as usize;
            while t > 1 {
                let p = spf[t] as usize;
                g.entry(p).or_default().push(i);
                while t % p == 0 {
                    t /= p;
                }
            }
        }

        let mut vis = vec![false; n];
        vis[0] = true;
        let mut q = vec![0usize];
        let mut ans = 0;

        while !q.is_empty() {
            let mut nq = Vec::new();
            for i in q {
                if i == n - 1 {
                    return ans;
                }
                if let Some(indices) = g.remove(&(nums[i] as usize)) {
                    for j in indices {
                        if !vis[j] {
                            vis[j] = true;
                            nq.push(j);
                        }
                    }
                }
                if i + 1 < n && !vis[i + 1] {
                    vis[i + 1] = true;
                    nq.push(i + 1);
                }
                if i > 0 && !vis[i - 1] {
                    vis[i - 1] = true;
                    nq.push(i - 1);
                }
            }
            q = nq;
            ans += 1;
        }
        ans
    }
}
