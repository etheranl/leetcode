// @desc see:https://leetcode.com/problems/count-total-number-of-colored-cells/description/

func coloredCells(n int) int64 {
	return int64(2*n*(n-1) + 1)
}
