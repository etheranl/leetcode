// @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/

import "math/bits"

func popcountDepth(nums []int64, queries [][]int64) []int {
	var depth [65]int
	for i := 2; i <= 64; i++ {
		depth[i] = depth[bits.OnesCount(uint(i))] + 1
	}

	getDepth := func(x int64) int {
		if x == 1 {
			return 0
		}
		return depth[bits.OnesCount64(uint64(x))] + 1
	}

	n := len(nums)
	const maxK = 5
	fenw := make([][]int, maxK+1)
	for i := range fenw {
		fenw[i] = make([]int, n+1)
	}

	add := func(bit []int, idx, delta int) {
		for i := idx + 1; i <= n; i += i & -i {
			bit[i] += delta
		}
	}

	query := func(bit []int, idx int) int {
		sum := 0
		for i := idx + 1; i > 0; i -= i & -i {
			sum += bit[i]
		}
		return sum
	}

	depths := make([]int, n)
	for i, v := range nums {
		d := getDepth(v)
		depths[i] = d
		if d <= maxK {
			add(fenw[d], i, 1)
		}
	}

	var ans []int
	for _, q := range queries {
		if q[0] == 1 {
			l, r, k := int(q[1]), int(q[2]), int(q[3])
			if k <= maxK {
				ans = append(ans, query(fenw[k], r)-query(fenw[k], l-1))
			} else {
				ans = append(ans, 0)
			}
		} else {
			idx := int(q[1])
			val := q[2]
			oldD := depths[idx]
			newD := getDepth(val)
			if newD != oldD {
				if oldD <= maxK {
					add(fenw[oldD], idx, -1)
				}
				if newD <= maxK {
					add(fenw[newD], idx, 1)
				}
				depths[idx] = newD
			}
		}
	}
	return ans
}
