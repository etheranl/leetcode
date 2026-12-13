// @desc see:https://leetcode.com/problems/maximize-cyclic-partition-score/description/

import "math"

func maximumScore(nums []int, k int) int64 {
	n := len(nums)
	limit := min(k, n>>1)
	if limit == 0 {
		return 0
	}

	const negInf = int64(math.MinInt64 / 4)
	solve := func(base int) int64 {
		dp := make([]int64, n+1)
		newDp := make([]int64, n+1)
		var result int64
		for i := 0; i < limit; i++ {
			for idx := range newDp {
				newDp[idx] = negInf
			}
			x, y := negInf, negInf
			for j := i; j < n; j++ {
				v := int64(nums[(base+j)%n])
				d := dp[j]
				if d-v > x {
					x = d - v
				}
				if d+v > y {
					y = d + v
				}
				best := newDp[j]
				if x+v > best {
					best = x + v
				}
				if y-v > best {
					best = y - v
				}
				newDp[j+1] = best
			}
			dp, newDp = newDp, dp
			if dp[n] > result {
				result = dp[n]
			}
		}
		return result
	}

	minIdx := 0
	for i := 1; i < n; i++ {
		if nums[i] < nums[minIdx] {
			minIdx = i
		}
	}
	return max(solve(minIdx), solve((minIdx+1)%n))
}
