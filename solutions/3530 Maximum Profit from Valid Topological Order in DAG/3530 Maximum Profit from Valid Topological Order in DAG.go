// @desc see:https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/

import "math/bits"

func maxProfit(n int, edges [][]int, score []int) int {
	prereq := make([]int, n)
	for _, e := range edges {
		prereq[e[1]] |= 1 << e[0]
	}

	total := 1 << n
	dp := make([]int, total)
	for i := range dp {
		dp[i] = -1
	}
	dp[0] = 0

	for mask := 0; mask < total; mask++ {
		cur := dp[mask]
		if cur == -1 {
			continue
		}
		pos := bits.OnesCount(uint(mask)) + 1
		for i := 0; i < n; i++ {
			bit := 1 << i
			if (mask&bit) == 0 && (mask&prereq[i]) == prereq[i] {
				next := mask | bit
				val := cur + pos*score[i]
				if val > dp[next] {
					dp[next] = val
				}
			}
		}
	}
	return dp[total-1]
}
