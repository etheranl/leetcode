// @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/description/

import (
	"container/heap"
	"math"
)

type weightEdge struct {
	to     int
	weight int64
}

type weightState struct {
	dist int64
	node int
}

type weightHeap []weightState

func (h weightHeap) Len() int            { return len(h) }
func (h weightHeap) Less(i, j int) bool  { return h[i].dist < h[j].dist }
func (h weightHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *weightHeap) Push(x interface{}) { *h = append(*h, x.(weightState)) }
func (h *weightHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func minimumWeight(n int, edges [][]int, src1 int, src2 int, dest int) int64 {
	const inf = int64(math.MaxInt64)
	forwardGraph := make([][]weightEdge, n)
	reverseGraph := make([][]weightEdge, n)

	for _, e := range edges {
		from, to, w := e[0], e[1], int64(e[2])
		forwardGraph[from] = append(forwardGraph[from], weightEdge{to, w})
		reverseGraph[to] = append(reverseGraph[to], weightEdge{from, w})
	}

	dijkstra := func(graph [][]weightEdge, start int) []int64 {
		distances := make([]int64, n)
		for i := range distances {
			distances[i] = inf
		}
		distances[start] = 0
		pq := &weightHeap{{0, start}}
		heap.Init(pq)

		for pq.Len() > 0 {
			cur := heap.Pop(pq).(weightState)
			if cur.dist > distances[cur.node] {
				continue
			}
			for _, next := range graph[cur.node] {
				nd := cur.dist + next.weight
				if nd < distances[next.to] {
					distances[next.to] = nd
					heap.Push(pq, weightState{nd, next.to})
				}
			}
		}
		return distances
	}

	distFromSrc1 := dijkstra(forwardGraph, src1)
	distFromSrc2 := dijkstra(forwardGraph, src2)
	distToDest := dijkstra(reverseGraph, dest)

	minWeight := inf
	for i := 0; i < n; i++ {
		if distFromSrc1[i] < inf && distFromSrc2[i] < inf && distToDest[i] < inf {
			total := distFromSrc1[i] + distFromSrc2[i] + distToDest[i]
			if total < minWeight {
				minWeight = total
			}
		}
	}

	if minWeight == inf {
		return -1
	}
	return minWeight
}
