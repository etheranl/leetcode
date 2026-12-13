// @desc see:https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/description/

impl Solution {
    pub fn maximum_requests(n: i32, requests: Vec<Vec<i32>>) -> i32 {
        let mut dp = vec![0; n as usize];
        let i = 0;
        Self::dfs_helper(&mut dp, n as usize, &requests, i)
    }

    fn dfs_helper(dp: &mut Vec<i32>, _n: usize, requests: &Vec<Vec<i32>>, i: usize) -> i32 {
        if i == requests.len() {
            return if dp.iter().all(|&x| x == 0) {
                0
            } else {
                i32::MIN
            };
        }
        dp[requests[i][0] as usize] -= 1;
        dp[requests[i][1] as usize] += 1;
        let take = 1 + Self::dfs_helper(dp, _n, requests, i + 1);
        dp[requests[i][0] as usize] += 1;
        dp[requests[i][1] as usize] -= 1;
        take.max(Self::dfs_helper(dp, _n, requests, i + 1))
    }
}
