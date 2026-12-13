// @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/description/

impl Solution {
    pub fn max_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        fn solve(l: isize, r: isize, s: i32, nums: &[i32]) -> i32 {
            let n = nums.len();
            let mut f = vec![vec![-1; n]; n];
            fn dfs(i: isize, j: isize, s: i32, nums: &[i32], f: &mut Vec<Vec<i32>>) -> i32 {
                if j - i < 1 {
                    return 0;
                }
                let iu = i as usize;
                let ju = j as usize;
                if f[iu][ju] != -1 {
                    return f[iu][ju];
                }
                let mut ans = 0;
                if nums[iu] + nums[iu + 1] == s {
                    ans = ans.max(1 + dfs(i + 2, j, s, nums, f));
                }
                if nums[iu] + nums[ju] == s {
                    ans = ans.max(1 + dfs(i + 1, j - 1, s, nums, f));
                }
                if nums[ju - 1] + nums[ju] == s {
                    ans = ans.max(1 + dfs(i, j - 2, s, nums, f));
                }
                f[iu][ju] = ans;
                ans
            }
            dfs(l, r, s, nums, &mut f)
        }
        let ni = n as isize;
        let a = solve(2, ni - 1, nums[0] + nums[1], &nums);
        let b = solve(0, ni - 3, nums[n - 1] + nums[n - 2], &nums);
        let c = solve(1, ni - 2, nums[0] + nums[n - 1], &nums);
        1 + a.max(b).max(c)
    }
}
