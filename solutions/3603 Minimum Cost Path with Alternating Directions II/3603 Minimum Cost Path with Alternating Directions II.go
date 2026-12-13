// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-ii/description/

import "math"

func minCost(m int, n int, waitCost [][]int) int64 {
	const inf = int64(math.MaxInt64 / 2)
	dp := make([]int64, n)
	for j := range dp {
		dp[j] = inf
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			prev := inf
			if i == 0 && j == 0 {
				prev = 0
			}
			if i > 0 && dp[j] < prev {
				prev = dp[j]
			}
			if j > 0 && dp[j-1] < prev {
				prev = dp[j-1]
			}
			var wait int64
			if !(i == 0 && j == 0) && !(i == m-1 && j == n-1) {
				wait = int64(waitCost[i][j])
			}
			dp[j] = prev + wait + int64(i+1)*int64(j+1)
		}
	}
	return dp[n-1]
}
