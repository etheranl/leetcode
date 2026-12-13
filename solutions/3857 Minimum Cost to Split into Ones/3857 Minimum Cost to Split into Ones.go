// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/

func minCost(n int) int {
	return n * (n - 1) / 2
}
