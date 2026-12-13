// @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-ii/description/

import "sort"

func powerUpdate(nums []int, p int, queries [][]int) []int {
	all := make([]int, len(nums)+len(queries))
	copy(all, nums)
	for i, q := range queries {
		all[len(nums)+i] = q[0]
	}
	sort.Ints(all)

	vals := make([]int, 0, len(all))
	rank := make(map[int]int, len(all))
	for i, v := range all {
		if i == 0 || v != all[i-1] {
			vals = append(vals, v)
			rank[v] = len(vals)
		}
	}

	m := len(vals)
	bit := make([]int, m+1)
	add := func(idx, delta int) {
		for ; idx <= m; idx += idx & -idx {
			bit[idx] += delta
		}
	}
	maxBit := 1
	for (maxBit << 1) <= m {
		maxBit <<= 1
	}

	for _, v := range nums {
		add(rank[v], 1)
	}

	const mod = int64(1000000007)
	modPow := func(base, exp int64) int64 {
		var res int64 = 1
		b := base % mod
		e := exp
		for e > 0 {
			if e&1 != 0 {
				res = (res * b) % mod
			}
			b = (b * b) % mod
			e >>= 1
		}
		return res
	}

	total := len(nums)
	curP := int64(p) % mod
	ans := make([]int, len(queries))
	for i, q := range queries {
		val, k := q[0], q[1]
		add(rank[val], 1)
		total++
		rem := total - k + 1
		idx := 0
		for step := maxBit; step > 0; step >>= 1 {
			next := idx + step
			if next <= m && bit[next] < rem {
				idx = next
				rem -= bit[next]
			}
		}
		curP = modPow(curP, int64(vals[idx]))
		ans[i] = int(curP)
	}
	return ans
}
