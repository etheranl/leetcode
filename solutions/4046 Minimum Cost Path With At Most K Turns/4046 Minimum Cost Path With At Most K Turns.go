// @desc see:https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/

func minCost(grid [][]int, k int) int {
	m, n := len(grid), len(grid[0])
	const inf = 1_000_000_000
	dp := make([]int, m*n)
	ndp := make([]int, m*n)
	for i := range dp {
		dp[i] = inf
	}
	dp[0] = grid[0][0]

	for t := 0; t <= k; t++ {
		copy(ndp, dp)
		for i := 0; i < m; i++ {
			row := grid[i]
			off := i * n
			mn := inf
			for j := 0; j < n; j++ {
				if mn != inf {
					mn += row[j]
				}
				if dp[off+j] < mn {
					mn = dp[off+j]
				}
				if mn < ndp[off+j] {
					ndp[off+j] = mn
				}
			}
			mn = inf
			for j := n - 1; j >= 0; j-- {
				if mn != inf {
					mn += row[j]
				}
				if dp[off+j] < mn {
					mn = dp[off+j]
				}
				if mn < ndp[off+j] {
					ndp[off+j] = mn
				}
			}
		}
		for j := 0; j < n; j++ {
			mn := inf
			for i := 0; i < m; i++ {
				idx := i*n + j
				if mn != inf {
					mn += grid[i][j]
				}
				if dp[idx] < mn {
					mn = dp[idx]
				}
				if mn < ndp[idx] {
					ndp[idx] = mn
				}
			}
			mn = inf
			for i := m - 1; i >= 0; i-- {
				idx := i*n + j
				if mn != inf {
					mn += grid[i][j]
				}
				if dp[idx] < mn {
					mn = dp[idx]
				}
				if mn < ndp[idx] {
					ndp[idx] = mn
				}
			}
		}
		dp, ndp = ndp, dp
	}
	ans := dp[m*n-1]
	if ans == inf {
		return -1
	}
	return ans
}
