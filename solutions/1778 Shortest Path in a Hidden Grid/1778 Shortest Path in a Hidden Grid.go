// @desc see:https://leetcode.com/problems/shortest-path-in-a-hidden-grid/description/

/**
 * // This is the GridMaster's API interface.
 * // You should not implement it, or speculate about its implementation
 * type GridMaster interface {
 *     CanMove(direction byte) bool
 *     Move(direction byte)
 *     IsTarget() bool
 * }
 */

func findShortestPath(master GridMaster) int {
	type dir struct {
		move, back byte
		dx, dy     int
	}
	dirs := []dir{
		{'U', 'D', 0, -1},
		{'D', 'U', 0, 1},
		{'L', 'R', -1, 0},
		{'R', 'L', 1, 0},
	}

	visited := make(map[[2]int]bool)
	hasTarget := false
	var target [2]int

	var dfs func(x, y int)
	dfs = func(x, y int) {
		pos := [2]int{x, y}
		if visited[pos] {
			return
		}
		visited[pos] = true
		if master.IsTarget() {
			target = pos
			hasTarget = true
			return
		}
		for _, d := range dirs {
			if master.CanMove(d.move) {
				master.Move(d.move)
				dfs(x+d.dx, y+d.dy)
				master.Move(d.back)
			}
		}
	}

	dfs(0, 0)
	if !hasTarget {
		return -1
	}

	type state struct {
		x, y, dist int
	}
	queue := []state{{0, 0, 0}}
	bfsVisited := map[[2]int]bool{{0, 0}: true}

	for head := 0; head < len(queue); head++ {
		cur := queue[head]
		if cur.x == target[0] && cur.y == target[1] {
			return cur.dist
		}
		for _, d := range dirs {
			nx, ny := cur.x+d.dx, cur.y+d.dy
			npos := [2]int{nx, ny}
			if !bfsVisited[npos] && visited[npos] {
				bfsVisited[npos] = true
				queue = append(queue, state{nx, ny, cur.dist + 1})
			}
		}
	}

	return -1
}
