// @desc see:https://leetcode.com/problems/smallest-balanced-split-queries/description/

import "slices"

func balancedSplits(s string, queries []string) []int {
	n := len(s)
	var first, last [26]int
	for i := range first {
		first[i] = -1
		last[i] = -1
	}
	for i := 0; i < n; i++ {
		c := int(s[i] - 'a')
		if first[c] == -1 {
			first[c] = i
		}
		last[c] = i
	}

	var cache [26 * 26]int
	for i := range cache {
		cache[i] = -2
	}
	var events [52]int
	ans := make([]int, len(queries))

	for q, qry := range queries {
		c := int(qry[0] - 'a')
		d := int(qry[1] - 'a')
		key := c*26 + d
		res := cache[key]
		if res == -2 {
			m := 0
			for ch := c; ch <= d; ch++ {
				if first[ch] != -1 {
					events[m] = first[ch]
					m++
					events[m] = last[ch]
					m++
				}
			}
			if m == 0 {
				res = 0
			} else {
				sub := events[:m]
				slices.Sort(sub)
				k := m >> 1
				if sub[k-1] < sub[k] {
					res = sub[k-1]
				} else {
					res = -1
				}
			}
			cache[key] = res
		}
		ans[q] = res
	}
	return ans
}
