// @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/

func countStaircase(nums []int) int {
	n := len(nums)
	maxVal := 0
	for _, x := range nums {
		if x > maxVal {
			maxVal = x
		}
	}
	lookup := make([][]int, maxVal+1)
	result := 0

	for left := n - 1; left >= 0; left-- {
		v := nums[left]
		lookup[v] = append(lookup[v], left)
		right := left
		d := 0
		l := -1
		r := n
		for right < r && l < r {
			idxs := lookup[nums[right]]
			ln := len(idxs)
			if idxs[ln-1] == right {
				d++
				if ln < d {
					break
				}
				if ln >= d+1 {
					if bound := idxs[ln-1-d]; bound < r {
						r = bound
					}
				}
				if need := idxs[ln-d]; need > l {
					l = need
				}
			}
			if l <= right {
				result++
			}
			right++
		}
	}
	return result
}
