// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/

import "math/bits"

func minOperations(nums []int) int {
	n := len(nums)
	buckets := make([]map[int]int, 32)
	var totals [32]int
	for _, x := range nums {
		l := bits.Len(uint(x))
		if buckets[l] == nil {
			buckets[l] = make(map[int]int)
		}
		buckets[l][x]++
		totals[l]++
	}
	if totals[1] == n {
		return 0
	}

	candidates := make([]int, 0)
	for l := 2; l < 32; l++ {
		if totals[l] == 0 {
			continue
		}
		total := totals[l]
		for x, c := range buckets[l] {
			if c*2 > total {
				candidates = append(candidates, x)
				break
			}
		}
	}

	result := n
	for _, target := range candidates {
		c := 0
		for _, x := range nums {
			if x == target {
				continue
			}
			if x%target == 0 || target%x == 0 {
				c++
			} else {
				c += 2
			}
		}
		if c < result {
			result = c
		}
	}
	return result
}
