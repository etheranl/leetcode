// @desc see:https://leetcode.com/problems/sequentially-ordinal-rank-tracker/description/

import "container/heap"

type rankItem struct {
	score int
	name  string
}

type rankHeap struct {
	items []rankItem
	isMin bool
}

func (h rankHeap) Len() int { return len(h.items) }
func (h rankHeap) Less(i, j int) bool {
	a, b := h.items[i], h.items[j]
	if h.isMin {
		if a.score != b.score {
			return a.score < b.score
		}
		return a.name > b.name
	}
	if a.score != b.score {
		return a.score > b.score
	}
	return a.name < b.name
}
func (h rankHeap) Swap(i, j int)       { h.items[i], h.items[j] = h.items[j], h.items[i] }
func (h *rankHeap) Push(x interface{}) { h.items = append(h.items, x.(rankItem)) }
func (h *rankHeap) Pop() interface{} {
	old := h.items
	n := len(old)
	x := old[n-1]
	h.items = old[:n-1]
	return x
}

type SORTracker struct {
	minHeap *rankHeap
	maxHeap *rankHeap
}

func Constructor() SORTracker {
	return SORTracker{
		minHeap: &rankHeap{isMin: true},
		maxHeap: &rankHeap{isMin: false},
	}
}

func (this *SORTracker) Add(name string, score int) {
	heap.Push(this.minHeap, rankItem{score: score, name: name})
	heap.Push(this.maxHeap, heap.Pop(this.minHeap))
}

func (this *SORTracker) Get() string {
	maxElement := heap.Pop(this.maxHeap).(rankItem)
	heap.Push(this.minHeap, maxElement)
	return maxElement.name
}
