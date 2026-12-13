// @desc see:https://leetcode.com/problems/number-of-equal-numbers-blocks/description/

/**
 * Definition for BigArray.
 * type BigArray interface {
 *     At(index int64) int
 *     Size() int64
 * }
 */

func countBlocks(nums BigArray) int {
	n := nums.Size()
	search := func(l int64) int64 {
		r := n
		x := nums.At(l)
		for l < r {
			mid := l + (r-l)/2
			if nums.At(mid) != x {
				r = mid
			} else {
				l = mid + 1
			}
		}
		return l
	}

	ans := 0
	for i := int64(0); i < n; ans++ {
		i = search(i)
	}
	return ans
}
