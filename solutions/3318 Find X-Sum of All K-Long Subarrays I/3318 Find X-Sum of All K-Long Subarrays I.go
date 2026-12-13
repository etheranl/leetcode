// @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/

import "sort"

func findXSum(nums []int, k int, x int) []int {
	n := len(nums)
	result := make([]int, 0, n-k+1)

	type pair struct {
		val, cnt int
	}

	helper := func(sub []int) int {
		freq := make(map[int]int)
		for _, num := range sub {
			freq[num]++
		}
		elements := make([]pair, 0, len(freq))
		for val, cnt := range freq {
			elements = append(elements, pair{val, cnt})
		}
		sort.Slice(elements, func(i, j int) bool {
			if elements[i].cnt != elements[j].cnt {
				return elements[i].cnt > elements[j].cnt
			}
			return elements[i].val > elements[j].val
		})
		limit := min(x, len(elements))
		sum := 0
		for i := 0; i < limit; i++ {
			sum += elements[i].val * elements[i].cnt
		}
		return sum
	}

	for i := 0; i <= n-k; i++ {
		result = append(result, helper(nums[i:i+k]))
	}
	return result
}
