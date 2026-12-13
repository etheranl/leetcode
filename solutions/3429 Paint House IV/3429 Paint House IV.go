// @desc see:https://leetcode.com/problems/paint-house-iv/description/

func minCost(n int, cost [][]int) int64 {
	const inf int64 = 1 << 60
	l := len(cost[0])
	dp := make([][]int64, l)
	for i := range dp {
		dp[i] = make([]int64, l)
	}

	half := n >> 1
	for k := 0; k < half; k++ {
		newDp := make([][]int64, l)
		for i := range newDp {
			newDp[i] = make([]int64, l)
			for j := range newDp[i] {
				newDp[i][j] = inf
			}
		}
		ck1 := cost[k]
		ck2 := cost[n-1-k]
		for i := 0; i < l; i++ {
			for j := 0; j < l; j++ {
				if i == j {
					continue
				}
				base := dp[i][j]
				for ni := 0; ni < l; ni++ {
					if ni == i {
						continue
					}
					c1 := base + int64(ck1[ni])
					for nj := 0; nj < l; nj++ {
						if nj == j || ni == nj {
							continue
						}
						if val := c1 + int64(ck2[nj]); val < newDp[ni][nj] {
							newDp[ni][nj] = val
						}
					}
				}
			}
		}
		dp = newDp
	}

	ans := inf
	for i := 0; i < l; i++ {
		for j := 0; j < l; j++ {
			if i != j && dp[i][j] < ans {
				ans = dp[i][j]
			}
		}
	}
	return ans
}
