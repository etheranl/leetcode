// @desc see:https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/

import "slices"

func simpleGraphExists(degrees []int) bool {
	var total int64
	for _, deg := range degrees {
		total += int64(deg)
	}
	if total%2 != 0 {
		return false
	}

	d := slices.Clone(degrees)
	slices.SortFunc(d, func(a, b int) int {
		if b < a {
			return -1
		}
		if b > a {
			return 1
		}
		return 0
	})

	n := len(d)
	var lhs, suffix2 int64
	suffix1 := total
	i := n - 1

	for k := 1; k <= n; k++ {
		lhs += int64(d[k-1])
		suffix1 -= int64(d[k-1])
		for i >= 0 && d[i] < k {
			suffix2 += int64(d[i])
			i--
		}
		k64 := int64(k)
		rhs := k64 * (k64 - 1)
		if i-k+1 > 0 {
			rhs += int64(i-k+1)*k64 + suffix2
		} else {
			rhs += suffix1
		}
		if lhs > rhs {
			return false
		}
	}
	return true
}
