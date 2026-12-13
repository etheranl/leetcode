// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/

func minMoves(nums []int) int {
	mx, s := 0, 0
	for _, x := range nums {
		mx = max(mx, x)
		s += x
	}
	return mx*len(nums) - s
}
