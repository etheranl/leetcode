// @desc see:https://leetcode.com/problems/find-the-minimum-cost-array-permutation/description/

impl Solution {
    pub fn find_permutation(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let full = (1usize << n) - 1;
        let mut memo = vec![vec![-1i32; n]; 1 << n];

        fn dfs(mask: usize, pre: usize, nums: &[i32], memo: &mut [Vec<i32>]) -> i32 {
            let n = nums.len();
            if mask == (1 << n) - 1 {
                return (pre as i32 - nums[0]).abs();
            }
            if memo[mask][pre] != -1 {
                return memo[mask][pre];
            }
            let mut best = i32::MAX;
            for cur in 1..n {
                if (mask >> cur) & 1 == 0 {
                    let cand = (pre as i32 - nums[cur]).abs() + dfs(mask | (1 << cur), cur, nums, memo);
                    best = best.min(cand);
                }
            }
            memo[mask][pre] = best;
            best
        }

        let mut ans = Vec::with_capacity(n);
        let mut mask = 1usize;
        let mut pre = 0usize;
        loop {
            ans.push(pre as i32);
            if mask == full {
                break;
            }
            let res = dfs(mask, pre, &nums, &mut memo);
            for cur in 1..n {
                if (mask >> cur) & 1 == 0 {
                    let cand = (pre as i32 - nums[cur]).abs()
                        + dfs(mask | (1 << cur), cur, &nums, &mut memo);
                    if cand == res {
                        mask |= 1 << cur;
                        pre = cur;
                        break;
                    }
                }
            }
        }
        ans
    }
}
