// @desc see:https://leetcode.com/problems/elevator-requests-iv/description/

import (
	"math"
	"slices"
)

func elevatorRequests(n int, start int, requests [][]int) int64 {
	abs := func(x int) int {
		if x < 0 {
			return -x
		}
		return x
	}

	lookup := make(map[int]int)
	for _, req := range requests {
		a, f := req[0], req[1]
		if prev, ok := lookup[f]; !ok || a > prev {
			lookup[f] = a
		}
	}
	pairs := make([][2]int, 0, len(lookup))
	for f, a := range lookup {
		pairs = append(pairs, [2]int{f, a})
	}
	slices.SortFunc(pairs, func(a, b [2]int) int {
		if a[0] < b[0] {
			return -1
		}
		if a[0] > b[0] {
			return 1
		}
		return 0
	})

	m := len(pairs)
	if m == 1 {
		return int64(max(abs(start-pairs[0][0]), pairs[0][1]))
	}

	const inf int64 = math.MaxInt64 / 4
	dp0 := make([]int64, m)
	dp1 := make([]int64, m)
	ndp0 := make([]int64, m)
	ndp1 := make([]int64, m)
	for i := range dp0 {
		dp0[i] = inf
		dp1[i] = inf
	}
	dp0[1] = int64(max(abs(start-pairs[0][0]), pairs[0][1]))
	dp1[0] = int64(max(abs(start-pairs[m-1][0]), pairs[m-1][1]))

	result := inf
	for l := m - 1; l >= 1; l-- {
		for i := range ndp0 {
			ndp0[i] = inf
			ndp1[i] = inf
		}
		limit := m - l
		for i := 0; i <= limit; i++ {
			j := i + l - 1
			for s := 0; s < 2; s++ {
				var cur int64
				if s == 0 {
					cur = dp0[i]
				} else {
					cur = dp1[i]
				}
				if cur == inf {
					continue
				}
				var x int
				if s == 0 {
					x = pairs[i-1][0]
				} else {
					x = pairs[j+1][0]
				}
				if l == 1 {
					cand := max(cur+int64(abs(x-pairs[i][0])), int64(pairs[i][1]))
					if cand < result {
						result = cand
					}
					continue
				}
				cLeft := max(cur+int64(abs(x-pairs[i][0])), int64(pairs[i][1]))
				if cLeft < ndp0[i+1] {
					ndp0[i+1] = cLeft
				}
				cRight := max(cur+int64(abs(x-pairs[j][0])), int64(pairs[j][1]))
				if cRight < ndp1[i] {
					ndp1[i] = cRight
				}
			}
		}
		dp0, ndp0 = ndp0, dp0
		dp1, ndp1 = ndp1, dp1
	}
	return result
}
