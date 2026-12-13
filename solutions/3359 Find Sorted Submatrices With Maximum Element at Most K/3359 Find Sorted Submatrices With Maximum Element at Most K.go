// @desc see:https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/description/

func countSubmatrices(grid [][]int, k int) int64 {
	rows := len(grid)
	cols := len(grid[0])

	type stackItem struct {
		length int64
		count  int64
	}

	groups := make([][]stackItem, cols)
	sums := make([]int64, cols)
	var result int64
	rowLengths := make([]int64, cols)

	for row := 0; row < rows; row++ {
		for col := 0; col < cols; col++ {
			if grid[row][col] <= k {
				if col > 0 && grid[row][col-1] >= grid[row][col] {
					rowLengths[col] = rowLengths[col-1] + 1
				} else {
					rowLengths[col] = 1
				}
				var lengthCount int64 = 1
				stack := groups[col]
				for len(stack) > 0 && stack[len(stack)-1].length > rowLengths[col] {
					top := stack[len(stack)-1]
					stack = stack[:len(stack)-1]
					lengthCount += top.count
					sums[col] -= top.length * top.count
				}
				if len(stack) == 0 || stack[len(stack)-1].length != rowLengths[col] {
					stack = append(stack, stackItem{rowLengths[col], 0})
				}
				stack[len(stack)-1].count += lengthCount
				groups[col] = stack
				sums[col] += rowLengths[col] * lengthCount
				result += sums[col]
			} else {
				groups[col] = groups[col][:0]
				sums[col] = 0
			}
		}
	}
	return result
}
