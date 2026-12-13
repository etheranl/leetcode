// @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/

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

func minOperations(nums []int) int {
	n := len(nums)
	if n < 3 {
		return -1
	}

	slopeTrick := func(forward bool) ([]int, []int) {
		costs := make([]int, n)
		peaks := make([]int, n)
		var h maxHeap
		cost := 0
		for i := 0; i < n; i++ {
			x := nums[i]
			if !forward {
				x = nums[n-1-i]
			}
			y := x - i
			if y < 1 {
				cost += 1 - y
				y = 1
			}
			h.push(y)
			h.push(y)
			mx := h.pop()
			cost += mx - y
			costs[i] = cost
			peaks[i] = mx + i
		}
		return costs, peaks
	}

	leftCost, leftPeak := slopeTrick(true)
	rightCost, rightPeak := slopeTrick(false)
	result := math.MaxInt
	for i := 1; i < n-1; i++ {
		j := n - 1 - i
		if cur := leftCost[i] + rightCost[j] - (min(leftPeak[i], rightPeak[j]) - nums[i]); cur < result {
			result = cur
		}
	}
	return result
}
