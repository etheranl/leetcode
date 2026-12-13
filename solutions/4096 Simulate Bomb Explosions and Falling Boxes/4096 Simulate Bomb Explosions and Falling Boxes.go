// @desc see:https://leetcode.com/problems/simulate-bomb-explosions-and-falling-boxes/description/

func finalGrid(grid [][]byte) [][]byte {
	m, n := len(grid), len(grid[0])
	dirs := [4][2]int{{1, 0}, {0, 1}, {-1, 0}, {0, -1}}
	nbrs := [8][2]int{{-1, -1}, {-1, 0}, {-1, 1}, {0, -1}, {0, 1}, {1, -1}, {1, 0}, {1, 1}}
	var bombs [][2]int
	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			if grid[r][c] == '*' {
				bombs = append(bombs, [2]int{r, c})
			}
		}
	}

	for {
		changed := false
		var exploded []int
		for i, b := range bombs {
			r, c := b[0], b[1]
			for _, d := range dirs {
				nr, nc := r+d[0], c+d[1]
				if nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == '#' {
					exploded = append(exploded, i)
					break
				}
			}
		}
		for _, idx := range exploded {
			r, c := bombs[idx][0], bombs[idx][1]
			for _, d := range nbrs {
				nr, nc := r+d[0], c+d[1]
				if nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == '#' {
					grid[nr][nc] = '-'
					changed = true
				}
			}
		}
		for c := 0; c < n; c++ {
			for r := m - 2; r >= 0; r-- {
				if grid[r][c] == '#' && grid[r+1][c] == '-' {
					grid[r][c] = '-'
					grid[r+1][c] = '#'
					changed = true
				}
			}
		}
		if !changed {
			break
		}
	}
	return grid
}
