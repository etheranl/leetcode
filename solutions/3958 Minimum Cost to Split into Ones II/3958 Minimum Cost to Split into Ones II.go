// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/description/

func minCost(n int) int64 {
	return int64(n * (n - 1) / 2)
}
