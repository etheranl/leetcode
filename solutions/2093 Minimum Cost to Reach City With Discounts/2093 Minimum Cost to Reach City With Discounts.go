// @desc see:https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/description/

import (
	"container/heap"
	"math"
)

type discountEdge struct {
	to, weight int
}

type discountState struct {
	cost, city, used int
}

type discountHeap []discountState

func (h discountHeap) Len() int            { return len(h) }
func (h discountHeap) Less(i, j int) bool  { return h[i].cost < h[j].cost }
func (h discountHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *discountHeap) Push(x interface{}) { *h = append(*h, x.(discountState)) }
func (h *discountHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func minimumCost(n int, highways [][]int, discounts int) int {
	graph := make([][]discountEdge, n)
	for _, h := range highways {
		a, b, c := h[0], h[1], h[2]
		graph[a] = append(graph[a], discountEdge{b, c})
		graph[b] = append(graph[b], discountEdge{a, c})
	}

	visited := make([][]int, n)
	for i := 0; i < n; i++ {
		visited[i] = make([]int, discounts+1)
		for j := 0; j <= discounts; j++ {
			visited[i][j] = math.MaxInt
		}
	}
	visited[0][0] = 0

	pq := &discountHeap{{0, 0, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(discountState)
		if cur.city == n-1 {
			return cur.cost
		}
		if cur.cost > visited[cur.city][cur.used] {
			continue
		}
		for _, e := range graph[cur.city] {
			if cur.cost+e.weight < visited[e.to][cur.used] {
				visited[e.to][cur.used] = cur.cost + e.weight
				heap.Push(pq, discountState{visited[e.to][cur.used], e.to, cur.used})
			}
			if cur.used < discounts && cur.cost+e.weight/2 < visited[e.to][cur.used+1] {
				visited[e.to][cur.used+1] = cur.cost + e.weight/2
				heap.Push(pq, discountState{visited[e.to][cur.used+1], e.to, cur.used + 1})
			}
		}
	}

	return -1
}
