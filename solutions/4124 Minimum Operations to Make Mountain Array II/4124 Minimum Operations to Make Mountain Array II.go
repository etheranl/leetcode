// @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-ii/description/

import "math"

type maxHeap []int

func (h *maxHeap) push(val int) {
	*h = append(*h, val)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i] <= (*h)[p] {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *maxHeap) pop() int {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	if len(s) > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < len(s) && s[l] > s[best] {
				best = l
			}
			if r < len(s) && s[r] > s[best] {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

func minOperations(nums []int) int64 {
	n := len(nums)
	if n < 3 {
		return -1
	}

	slopeTrick := func(forward bool) ([]int64, []int) {
		costs := make([]int64, n)
		peaks := make([]int, n)
		var h maxHeap
		var cost int64
		for i := 0; i < n; i++ {
			x := nums[i]
			if !forward {
				x = nums[n-1-i]
			}
			y := x - i
			h.push(y)
			h.push(y)
			mx := h.pop()
			cost += int64(mx - y)
			costs[i] = cost
			peaks[i] = mx + i
		}
		return costs, peaks
	}

	leftCost, leftPeak := slopeTrick(true)
	rightCost, rightPeak := slopeTrick(false)
	result := int64(math.MaxInt64)
	for i := 1; i < n-1; i++ {
		j := n - 1 - i
		if cur := leftCost[i] + rightCost[j] - int64(min(leftPeak[i], rightPeak[j])-nums[i]); cur < result {
			result = cur
		}
	}
	return result
}
