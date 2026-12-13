// @desc see:https://leetcode.com/problems/find-the-number-of-copy-arrays/description/

func countArrays(original []int, bounds [][]int) int {
	left := int64(bounds[0][0])
	right := int64(bounds[0][1])
	for i := 1; i < len(original); i++ {
		diff := int64(original[i]) - int64(original[i-1])
		left = max(left+diff, int64(bounds[i][0]))
		right = min(right+diff, int64(bounds[i][1]))
		if left > right {
			return 0
		}
	}
	return int(right - left + 1)
}
