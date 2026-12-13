// @desc see:https://leetcode.com/problems/create-grid-with-exactly-k-paths-ii/description/

import "math/bits"

func createGrid(k int) []string {
	l := bits.Len(uint(k))
	m := 2 * l
	n := l + 3
	grid := make([][]byte, m)
	for r := 0; r < m; r++ {
		row := make([]byte, n)
		for c := 0; c < n; c++ {
			row[c] = '#'
		}
		grid[r] = row
	}
	for i := 0; i < l; i++ {
		r := 2 * i
		grid[r][i] = '.'
		grid[r][i+1] = '.'
		grid[r+1][i] = '.'
		grid[r+1][i+1] = '.'
		if k&(1<<i) != 0 {
			for c := i + 2; c < n; c++ {
				grid[r][c] = '.'
			}
		}
	}
	for r := 0; r < m; r++ {
		grid[r][n-1] = '.'
	}
	res := make([]string, m)
	for r := 0; r < m; r++ {
		res[r] = string(grid[r])
	}
	return res
}
