// @desc see:https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/description/

func minCostToMoveChips(position []int) int {
	a := 0
	for _, p := range position {
		a += p & 1
	}
	b := len(position) - a
	if a < b {
		return a
	}
	return b
}
