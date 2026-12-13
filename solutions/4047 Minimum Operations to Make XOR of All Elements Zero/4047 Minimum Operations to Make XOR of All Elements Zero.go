// @desc see:https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/

import "math/bits"

func minOperations(nums []int) int {
	total := 0
	maxVal := 0
	numsSet := make(map[int]struct{})
	for _, x := range nums {
		total ^= x
		if x > maxVal {
			maxVal = x
		}
		numsSet[x] = struct{}{}
	}
	if total == 0 {
		return 0
	}
	if len(numsSet) == 1 {
		return -1
	}

	vals := make([]int, 0, len(numsSet))
	for x := range numsSet {
		vals = append(vals, x)
	}
	limit := 1 << bits.Len(uint(maxVal))
	lookup := make([]bool, limit)
	left := map[int]struct{}{0: {}}
	right := map[int]struct{}{total: {}}
	steps := 0

	for len(left) > 0 {
		if len(left) > len(right) {
			left, right = right, left
		}
		for x := range left {
			if _, ok := right[x]; ok {
				if steps != len(nums) {
					return steps
				}
				return -1
			}
			lookup[x] = true
		}
		nextLeft := make(map[int]struct{})
		for x := range left {
			for _, v := range vals {
				nx := x ^ v
				if !lookup[nx] {
					nextLeft[nx] = struct{}{}
				}
			}
		}
		left = nextLeft
		steps++
	}
	return -1
}
