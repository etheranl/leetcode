// @desc see:https://leetcode.com/problems/smallest-number-with-all-set-bits/description/

func smallestNumber(n int) int {
	x := 1
	for x-1 < n {
		x <<= 1
	}
	return x - 1
}
