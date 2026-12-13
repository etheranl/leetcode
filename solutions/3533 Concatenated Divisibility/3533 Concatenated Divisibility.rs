// @desc see:https://leetcode.com/problems/concatenated-divisibility/description/

impl Solution {
    pub fn concatenated_divisibility(mut nums: Vec<i32>, k: i32) -> Vec<i32> {
        nums.sort_unstable();
        let n = nums.len();
        let ku = k as usize;
        let mut pow10 = Vec::with_capacity(n);
        for &x in &nums {
            let mut p = 1usize;
            let mut v = x;
            loop {
                p = p * 10 % ku;
                v /= 10;
                if v == 0 {
                    break;
                }
            }
            pow10.push(p);
        }

        let mut ans = Vec::with_capacity(n);
        let mut vis = vec![vec![false; ku]; 1usize << n];

        fn dfs(
            s: usize,
            x: usize,
            ku: usize,
            nums: &[i32],
            pow10: &[usize],
            vis: &mut [Vec<bool>],
            ans: &mut Vec<i32>,
        ) -> bool {
            if s == 0 {
                return x == 0;
            }
            if vis[s][x] {
                return false;
            }
            vis[s][x] = true;
            let mut t = s;
            while t > 0 {
                let i = t.trailing_zeros() as usize;
                t &= t - 1;
                let nx = (x * pow10[i] + nums[i] as usize) % ku;
                if dfs(s ^ (1usize << i), nx, ku, nums, pow10, vis, ans) {
                    ans.push(nums[i]);
                    return true;
                }
            }
            false
        }

        if !dfs((1usize << n) - 1, 0, ku, &nums, &pow10, &mut vis, &mut ans) {
            return Vec::new();
        }
        ans.reverse();
        ans
    }
}
