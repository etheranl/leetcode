// @desc see:https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-i/description/

import (
	"math"
	"sort"
)

func maximumValueSum(board [][]int) int64 {
	m := len(board)
	n := len(board[0])

	type cell struct {
		val  int64
		r, c int
	}

	colTop := make([][]cell, n)
	for i := 0; i < m; i++ {
		row := board[i]
		v1, v2, v3 := int64(math.MinInt64), int64(math.MinInt64), int64(math.MinInt64)
		c1, c2, c3 := -1, -1, -1
		for j := 0; j < n; j++ {
			v := int64(row[j])
			if v >= v1 {
				v3, c3 = v2, c2
				v2, c2 = v1, c1
				v1, c1 = v, j
			} else if v >= v2 {
				v3, c3 = v2, c2
				v2, c2 = v, j
			} else if v > v3 {
				v3, c3 = v, j
			}
		}
		top3 := [3]cell{{v1, i, c1}, {v2, i, c2}, {v3, i, c3}}
		for _, entry := range top3 {
			arr := colTop[entry.c]
			arr = append(arr, entry)
			for p := len(arr) - 1; p > 0 && arr[p].val > arr[p-1].val; p-- {
				arr[p], arr[p-1] = arr[p-1], arr[p]
			}
			if len(arr) > 3 {
				arr = arr[:3]
			}
			colTop[entry.c] = arr
		}
	}

	all := make([]cell, 0, n*3)
	for j := 0; j < n; j++ {
		all = append(all, colTop[j]...)
	}
	sort.Slice(all, func(i, j int) bool {
		return all[i].val > all[j].val
	})
	lim := len(all)
	if lim > 11 {
		lim = 11
	}

	ans := int64(math.MinInt64)
	for a := 0; a < lim; a++ {
		ca := all[a]
		for b := a + 1; b < lim; b++ {
			cb := all[b]
			if ca.r == cb.r || ca.c == cb.c {
				continue
			}
			for c := b + 1; c < lim; c++ {
				cc := all[c]
				if cc.r == ca.r || cc.r == cb.r || cc.c == ca.c || cc.c == cb.c {
					continue
				}
				if s := ca.val + cb.val + cc.val; s > ans {
					ans = s
				}
			}
		}
	}
	return ans
}
