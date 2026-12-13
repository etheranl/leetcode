// @desc see:https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/description/

impl Solution {
    pub fn sum_imbalance_numbers(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;
        for i in 0..n {
            let mut vis = vec![0i32; n + 2];
            vis[nums[i] as usize] = 1;
            let mut cnt = 0i32;
            for j in (i + 1)..n {
                let x = nums[j] as usize;
                if vis[x] == 0 {
                    cnt -= 1;
                    cnt += 1 ^ vis[x - 1];
                    cnt += 1 ^ vis[x + 1];
                    vis[x] = 1;
                }
                ans += cnt;
            }
        }
        ans
    }
}
