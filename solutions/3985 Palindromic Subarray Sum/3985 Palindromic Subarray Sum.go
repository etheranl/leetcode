// @desc see:https://leetcode.com/problems/palindromic-subarray-sum/description/

import "math"

func getSum(nums []int) int64 {
	const (
		bos = math.MinInt64
		sep = math.MinInt64 + 1
		eos = math.MinInt64 + 2
	)
	n := len(nums)
	prefix := make([]int64, n+1)
	T := make([]int64, 2*n+3)
	T[0] = bos
	T[1] = sep
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
		T[2*i+2] = int64(nums[i])
		T[2*i+3] = sep
	}
	T[2*n+2] = eos

	m := len(T)
	P := make([]int, m)
	C, R := 0, 0
	var ans int64
	for i := 1; i < m-1; i++ {
		if R > i {
			mirror := 2*C - i
			if R-i < P[mirror] {
				P[i] = R - i
			} else {
				P[i] = P[mirror]
			}
		}
		for T[i+1+P[i]] == T[i-1-P[i]] {
			P[i]++
		}
		if i+P[i] > R {
			C = i
			R = i + P[i]
		}
		s := prefix[(i+P[i])>>1] - prefix[(i-P[i])>>1]
		if s > ans {
			ans = s
		}
	}
	return ans
}
