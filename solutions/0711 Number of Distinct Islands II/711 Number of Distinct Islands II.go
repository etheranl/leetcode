// @desc see:https://leetcode.com/problems/number-of-distinct-islands-ii/description/

import (
	"sort"
	"strconv"
	"strings"
)

func numDistinctIslands2(grid [][]int) int {
	rows := len(grid)
	cols := len(grid[0])
	visited := make([][]bool, rows)
	for i := range visited {
		visited[i] = make([]bool, cols)
	}
	uniqueShapes := make(map[string]struct{})

	var dfs func(r, c int, cells *[][2]int)
	dfs = func(r, c int, cells *[][2]int) {
		if r < 0 || r >= rows || c < 0 || c >= cols || visited[r][c] || grid[r][c] == 0 {
			return
		}
		visited[r][c] = true
		*cells = append(*cells, [2]int{r, c})
		dfs(r+1, c, cells)
		dfs(r-1, c, cells)
		dfs(r, c+1, cells)
		dfs(r, c-1, cells)
	}

	transforms := [8][4]int{
		{1, 0, 0, 1},
		{1, 0, 0, -1},
		{-1, 0, 0, 1},
		{-1, 0, 0, -1},
		{0, 1, 1, 0},
		{0, 1, -1, 0},
		{0, -1, 1, 0},
		{0, -1, -1, 0},
	}

	normalize := func(cells [][2]int) string {
		best := ""
		for tIdx, tf := range transforms {
			pts := make([][2]int, len(cells))
			for i, rc := range cells {
				r, c := rc[0], rc[1]
				pts[i] = [2]int{tf[0]*r + tf[1]*c, tf[2]*r + tf[3]*c}
			}
			sort.Slice(pts, func(i, j int) bool {
				if pts[i][0] != pts[j][0] {
					return pts[i][0] < pts[j][0]
				}
				return pts[i][1] < pts[j][1]
			})
			minR, minC := pts[0][0], pts[0][1]
			var b strings.Builder
			for i, p := range pts {
				if i > 0 {
					b.WriteByte('|')
				}
				b.WriteString(strconv.Itoa(p[0] - minR))
				b.WriteByte(',')
				b.WriteString(strconv.Itoa(p[1] - minC))
			}
			shape := b.String()
			if tIdx == 0 || shape < best {
				best = shape
			}
		}
		return best
	}

	for i := 0; i < rows; i++ {
		for j := 0; j < cols; j++ {
			if grid[i][j] == 1 && !visited[i][j] {
				var cells [][2]int
				dfs(i, j, &cells)
				uniqueShapes[normalize(cells)] = struct{}{}
			}
		}
	}

	return len(uniqueShapes)
}
