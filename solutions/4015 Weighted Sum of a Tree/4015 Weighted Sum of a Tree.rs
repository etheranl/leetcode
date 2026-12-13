// @desc see:https://leetcode.com/problems/weighted-sum-of-a-tree/description/

impl Solution {
    pub fn weighted_sum(parent: Vec<i32>, nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[parent[i] as usize].push(i);
        }

        let mut ans = 0i64;
        let mut q = vec![0usize];
        let mut d = 0i64;

        while !q.is_empty() {
            d += 1;
            let mut nq = Vec::new();
            for &i in &q {
                ans += nums[i] as i64 * (1 - d);
                for &son in &g[i] {
                    nq.push(son);
                }
            }
            q = nq;
        }

        let sum: i64 = nums.iter().map(|&x| x as i64).sum();
        ans + d * sum
    }
}
