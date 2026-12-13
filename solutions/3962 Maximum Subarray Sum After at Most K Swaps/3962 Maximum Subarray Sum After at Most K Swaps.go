// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/

import "math"

type swapMinHeap []int64

func (h *swapMinHeap) push(v int64) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i] >= (*h)[p] {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *swapMinHeap) pop() int64 {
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
			if l < len(s) && s[l] < s[best] {
				best = l
			}
			if r < len(s) && s[r] < s[best] {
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

func maxSum(nums []int, k int) int64 {
	n := len(nums)
	negCnt := 0
	var maxVal int64 = math.MinInt64
	var posSum int64
	for _, x := range nums {
		v := int64(x)
		if v < 0 {
			negCnt++
		} else {
			posSum += v
		}
		if v > maxVal {
			maxVal = v
		}
	}
	if negCnt == n {
		return maxVal
	}
	if negCnt <= k {
		return posSum
	}

	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	update := func(h *swapMinHeap, total, x int64) int64 {
		if k == 0 {
			return total
		}
		if len(*h) < k {
			h.push(x)
			return total + x
		}
		if x > (*h)[0] {
			total += x - h.pop()
			h.push(x)
		}
		return total
	}

	var result int64
	dp := make([]int64, n)
	var negHeap, posHeap swapMinHeap

	for i := 0; i < n; i++ {
		negHeap = negHeap[:0]
		var total1 int64
		for j := i; j < n; j++ {
			if nums[j] < 0 {
				total1 = update(&negHeap, total1, -int64(nums[j]))
			}
			dp[j] = total1
		}
		posHeap = posHeap[:0]
		var total2 int64
		for j := 0; j < i; j++ {
			if nums[j] >= 0 {
				total2 = update(&posHeap, total2, int64(nums[j]))
			}
		}
		for j := n - 1; j >= i; j-- {
			cand := (prefix[j+1] - prefix[i]) + dp[j] + total2
			if cand > result {
				result = cand
			}
			if nums[j] >= 0 {
				total2 = update(&posHeap, total2, int64(nums[j]))
				if total2 > result {
					result = total2
				}
			}
		}
	}
	return result
}
