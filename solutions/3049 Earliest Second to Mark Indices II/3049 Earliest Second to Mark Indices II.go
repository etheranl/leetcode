// @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/

import "container/heap"

type minIntHeap []int

func (h minIntHeap) Len() int           { return len(h) }
func (h minIntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h minIntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minIntHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *minIntHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

func earliestSecondToMarkIndices(nums []int, changeIndices []int) int {
	n := len(nums)
	m := len(changeIndices)
	firstIdx := make([]int, n)
	for i := range firstIdx {
		firstIdx[i] = -1
	}
	for i := m - 1; i >= 0; i-- {
		idx := changeIndices[i] - 1
		if nums[idx] > 0 {
			firstIdx[idx] = i
		}
	}

	total := int64(n)
	minOps := int64(n)
	for i := 0; i < n; i++ {
		total += int64(nums[i])
		if firstIdx[i] != -1 {
			minOps++
		} else {
			minOps += int64(nums[i])
		}
	}
	if minOps > int64(m) {
		return -1
	}

	check := func(t int) bool {
		var h minIntHeap
		var saved int64
		cnt := 0
		for i := t - 1; i >= 0; i-- {
			idx := changeIndices[i] - 1
			if i != firstIdx[idx] {
				cnt++
				continue
			}
			val := nums[idx]
			heap.Push(&h, val)
			saved += int64(val)
			if cnt > 0 {
				cnt--
			} else {
				cnt++
				saved -= int64(heap.Pop(&h).(int))
			}
		}
		return total-(saved+int64(len(h))) <= int64(cnt)
	}

	left := int(minOps)
	right := m
	for left <= right {
		mid := left + (right-left)/2
		if check(mid) {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	if left <= m {
		return left
	}
	return -1
}
