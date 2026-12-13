// @desc see:https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/description/

import (
	"container/heap"
	"math"
)

/**
 * // This is the GridMaster's API interface.
 * // You should not implement it, or speculate about its implementation
 * type GridMaster interface {
 *     CanMove(direction byte) bool
 *     Move(direction byte) int
 *     IsTarget() bool
 * }
 */

type gridState struct {
	w, x, y int
}

type gridMinHeap []gridState

func (h gridMinHeap) Len() int            { return len(h) }
func (h gridMinHeap) Less(i, j int) bool  { return h[i].w < h[j].w }
func (h gridMinHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *gridMinHeap) Push(x interface{}) { *h = append(*h, x.(gridState)) }
func (h *gridMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func findShortestPath(master GridMaster) int {
	const m, n = 200, 200
	const sx, sy = 100, 100
	dirs := [5]int{-1, 0, 1, 0, -1}
	moveChar := [4]byte{'U', 'R', 'D', 'L'}

	var g [m][n]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			g[i][j] = -1
		}
	}

	tx, ty := -1, -1
	var dfs func(x, y int)
	dfs = func(x, y int) {
		if master.IsTarget() {
			tx, ty = x, y
		}
		for k := 0; k < 4; k++ {
			nx, ny := x+dirs[k], y+dirs[k+1]
			if 0 <= nx && nx < m && 0 <= ny && ny < n && g[nx][ny] == -1 && master.CanMove(moveChar[k]) {
				g[nx][ny] = master.Move(moveChar[k])
				dfs(nx, ny)
				master.Move(moveChar[(k+2)%4])
			}
		}
	}

	g[sx][sy] = 0
	dfs(sx, sy)
	if tx == -1 {
		return -1
	}

	var dist [m][n]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			dist[i][j] = math.MaxInt
		}
	}
	dist[sx][sy] = 0

	pq := &gridMinHeap{{0, sx, sy}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(gridState)
		if cur.x == tx && cur.y == ty {
			return cur.w
		}
		if cur.w > dist[cur.x][cur.y] {
			continue
		}
		for k := 0; k < 4; k++ {
			nx, ny := cur.x+dirs[k], cur.y+dirs[k+1]
			if 0 <= nx && nx < m && 0 <= ny && ny < n && g[nx][ny] != -1 {
				nd := cur.w + g[nx][ny]
				if nd < dist[nx][ny] {
					dist[nx][ny] = nd
					heap.Push(pq, gridState{nd, nx, ny})
				}
			}
		}
	}

	return -1
}
