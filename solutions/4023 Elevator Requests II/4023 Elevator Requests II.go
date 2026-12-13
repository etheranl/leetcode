// @desc see:https://leetcode.com/problems/elevator-requests-ii/description/

import (
	"math"
	"slices"
)

func elevatorRequests(n int, start int, requests []int) int64 {
	arr := slices.Clone(requests)
	if !slices.Contains(arr, start) {
		arr = append(arr, start)
	}
	slices.Sort(arr)
	m := len(arr)
	k := slices.Index(arr, start)

	const inf int64 = math.MaxInt64 / 4
	dp0 := make([]int64, m)
	dp1 := make([]int64, m)
	ndp0 := make([]int64, m)
	ndp1 := make([]int64, m)
	for i := range dp0 {
		dp0[i] = inf
		dp1[i] = inf
	}
	dp0[k] = 0
	dp1[k] = 0

	for l := 1; l < m; l++ {
		for i := range ndp0 {
			ndp0[i] = inf
			ndp1[i] = inf
		}
		rem := int64(m - l)
		lo := max(0, k-l+1)
		hi := min(m-l, k)
		for i := lo; i <= hi; i++ {
			j := i + l - 1
			c0, c1 := dp0[i], dp1[i]
			if i-1 >= 0 {
				v0 := c0 + int64(arr[i]-arr[i-1])*rem
				v1 := c1 + int64(arr[j]-arr[i-1])*rem
				if best := min(v0, v1); best < ndp0[i-1] {
					ndp0[i-1] = best
				}
			}
			if j+1 < m {
				v0 := c0 + int64(arr[j+1]-arr[i])*rem
				v1 := c1 + int64(arr[j+1]-arr[j])*rem
				if best := min(v0, v1); best < ndp1[i] {
					ndp1[i] = best
				}
			}
		}
		dp0, ndp0 = ndp0, dp0
		dp1, ndp1 = ndp1, dp1
	}
	return min(dp0[0], dp1[0])
}
