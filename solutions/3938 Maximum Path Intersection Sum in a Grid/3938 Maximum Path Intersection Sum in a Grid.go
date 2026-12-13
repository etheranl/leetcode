// @desc see:https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/description/

import "math"

func maxScore(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	result := math.MinInt

	if n >= 2 {
		for i := 0; i < m; i++ {
			row := grid[i]
			curr := row[0] + row[1]
			if curr > result {
				result = curr
			}
			for j := 2; j < n; j++ {
				if row[j-1] > curr {
					curr = row[j-1]
				}
				curr += row[j]
				if curr > result {
					result = curr
				}
			}
		}
	}

	if m >= 2 {
		for j := 0; j < n; j++ {
			curr := grid[0][j] + grid[1][j]
			if curr > result {
				result = curr
			}
			for i := 2; i < m; i++ {
				prev := grid[i-1][j]
				if prev > curr {
					curr = prev
				}
				curr += grid[i][j]
				if curr > result {
					result = curr
				}
			}
		}
	}

	for i := 1; i+1 < m; i++ {
		row := grid[i]
		for j := 1; j+1 < n; j++ {
			if row[j] > result {
				result = row[j]
			}
		}
	}

	return result
}
