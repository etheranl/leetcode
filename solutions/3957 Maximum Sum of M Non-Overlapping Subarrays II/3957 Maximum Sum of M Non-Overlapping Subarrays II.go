// @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/

import "math"

func maximumSum(nums []int, m int, l int, r int) int64 {
	n := len(nums)
	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	dq := make([]int, n+1)
	dpVal := make([]int64, n+1)
	dpCnt := make([]int, n+1)

	bestSingle := func() int64 {
		var result int64 = math.MinInt64
		head, tail := 0, 0
		for i := 1; i <= n; i++ {
			j := i - l
			if j >= 0 {
				pj := prefix[j]
				for head < tail && prefix[dq[tail-1]] >= pj {
					tail--
				}
				dq[tail] = j
				tail++
			}
			for head < tail && dq[head] < i-r {
				head++
			}
			if head < tail {
				cand := prefix[i] - prefix[dq[head]]
				if cand > result {
					result = cand
				}
			}
		}
		return result
	}

	evaluate := func(penalty int64) (int64, int) {
		dpVal[0] = 0
		dpCnt[0] = 0
		head, tail := 0, 0
		for i := 1; i <= n; i++ {
			j := i - l
			if j >= 0 {
				vj := dpVal[j] - prefix[j]
				cj := dpCnt[j]
				for head < tail {
					b := dq[tail-1]
					vb := dpVal[b] - prefix[b]
					if vj > vb || (vj == vb && cj < dpCnt[b]) {
						tail--
					} else {
						break
					}
				}
				dq[tail] = j
				tail++
			}
			for head < tail && dq[head] < i-r {
				head++
			}
			bestV := dpVal[i-1]
			bestC := dpCnt[i-1]
			if head < tail {
				f := dq[head]
				candV := (dpVal[f] - prefix[f]) + prefix[i] - penalty
				candC := dpCnt[f] + 1
				if candV > bestV || (candV == bestV && candC < bestC) {
					bestV = candV
					bestC = candC
				}
			}
			dpVal[i] = bestV
			dpCnt[i] = bestC
		}
		return dpVal[n], dpCnt[n]
	}

	single := bestSingle()
	dp0, cnt0 := evaluate(0)
	if cnt0 == 0 {
		return single
	}
	if cnt0 <= m {
		return dp0
	}

	var left, right int64 = 1, single
	for left <= right {
		mid := left + (right-left)/2
		if _, cnt := evaluate(mid); cnt <= m {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	ans, _ := evaluate(left)
	return ans + int64(m)*left
}
