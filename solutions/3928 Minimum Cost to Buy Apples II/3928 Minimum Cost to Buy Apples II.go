// @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/

import (
	"container/heap"
	"math"
)

type appleEdge struct {
	to int
	w  int64
}

type appleState struct {
	dist int64
	node int
}

type appleHeap []appleState

func (h appleHeap) Len() int           { return len(h) }
func (h appleHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h appleHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *appleHeap) Push(x any)        { *h = append(*h, x.(appleState)) }
func (h *appleHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func minCost(n int, prices []int, roads [][]int) []int {
	adj := make([][]appleEdge, 2*n)
	for _, r := range roads {
		u, v, c, t := r[0], r[1], int64(r[2]), int64(r[3])
		ret := c * t
		adj[u] = append(adj[u], appleEdge{to: v, w: c})
		adj[v] = append(adj[v], appleEdge{to: u, w: c})
		adj[u+n] = append(adj[u+n], appleEdge{to: v + n, w: ret})
		adj[v+n] = append(adj[v+n], appleEdge{to: u + n, w: ret})
	}
	for i := 0; i < n; i++ {
		adj[i] = append(adj[i], appleEdge{to: i + n, w: int64(prices[i])})
	}

	best := make([]int64, 2*n)
	result := make([]int, n)
	var h appleHeap

	for start := 0; start < n; start++ {
		target := start + n
		for i := range best {
			best[i] = math.MaxInt64
		}
		best[start] = 0
		best[target] = int64(prices[start])
		h = h[:0]
		heap.Push(&h, appleState{dist: 0, node: start})
		for h.Len() > 0 {
			top := heap.Pop(&h).(appleState)
			curr, u := top.dist, top.node
			if curr >= best[target] {
				break
			}
			if curr != best[u] {
				continue
			}
			for _, e := range adj[u] {
				nd := curr + e.w
				if nd < best[e.to] && nd < best[target] {
					best[e.to] = nd
					if e.to != target {
						heap.Push(&h, appleState{dist: nd, node: e.to})
					}
				}
			}
		}
		result[start] = int(best[target])
	}
	return result
}
