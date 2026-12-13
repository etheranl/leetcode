// @desc see:https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/description/

import "container/heap"

type peakNode struct {
	cost int
	idx  int
}

type peakHeap []peakNode

func (h peakHeap) Len() int           { return len(h) }
func (h peakHeap) Less(i, j int) bool { return h[i].cost < h[j].cost }
func (h peakHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *peakHeap) Push(x any)        { *h = append(*h, x.(peakNode)) }
func (h *peakHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func minOperations(nums []int, k int) int {
	n := len(nums)
	if 2*k > n {
		return -1
	}
	if k == 0 {
		return 0
	}
	removed := make([]bool, n)
	left := make([]int, n)
	right := make([]int, n)
	cost := make([]int, n)
	h := make(peakHeap, 0, n)

	for i := 0; i < n; i++ {
		l := (i - 1 + n) % n
		r := (i + 1) % n
		left[i] = l
		right[i] = r
		mx := nums[l]
		if nums[r] > mx {
			mx = nums[r]
		}
		if need := mx + 1 - nums[i]; need > 0 {
			cost[i] = need
		}
		h = append(h, peakNode{cost: cost[i], idx: i})
	}
	heap.Init(&h)

	result := 0
	for h.Len() > 0 {
		top := heap.Pop(&h).(peakNode)
		i := top.idx
		if removed[i] {
			continue
		}
		result += top.cost
		k--
		if k == 0 {
			break
		}
		l := left[i]
		r := right[i]
		cost[i] = cost[l] + cost[r] - cost[i]
		heap.Push(&h, peakNode{cost: cost[i], idx: i})
		removed[l] = true
		removed[r] = true
		nl := left[l]
		nr := right[r]
		left[i] = nl
		right[i] = nr
		right[nl] = i
		left[nr] = i
	}
	return result
}
