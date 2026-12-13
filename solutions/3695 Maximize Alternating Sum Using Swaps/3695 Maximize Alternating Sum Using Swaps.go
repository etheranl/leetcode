// @desc see:https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/

import "slices"

func maxAlternatingSum(nums []int, swaps [][]int) int64 {
	n := len(nums)
	parent := make([]int, n)
	rank := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
	}

	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}

	for _, sw := range swaps {
		a, b := find(sw[0]), find(sw[1])
		if a != b {
			if rank[a] < rank[b] {
				parent[a] = b
			} else if rank[a] > rank[b] {
				parent[b] = a
			} else {
				parent[b] = a
				rank[a]++
			}
		}
	}

	sz := make([]int, n)
	for i := 0; i < n; i++ {
		sz[find(i)]++
	}

	var ans int64
	groups := make(map[int][]int)
	odds := make([]int, n)
	for i := 0; i < n; i++ {
		r := find(i)
		if sz[r] == 1 {
			if i&1 == 1 {
				ans -= int64(nums[i])
			} else {
				ans += int64(nums[i])
			}
		} else {
			if i&1 == 1 {
				odds[r]++
			}
			groups[r] = append(groups[r], nums[i])
		}
	}

	for r, g := range groups {
		slices.Sort(g)
		odd := odds[r]
		for i := 0; i < odd; i++ {
			ans -= int64(g[i])
		}
		for i := odd; i < len(g); i++ {
			ans += int64(g[i])
		}
	}
	return ans
}
