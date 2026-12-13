// @desc see:https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/

func maxScore(n int, edges [][]int) int64 {
	a, b := int64(n), int64(n)
	var ans int64
	for c := int64(n - 1); c >= 1; c-- {
		ans += a * c
		a = b
		b = c
	}
	if len(edges) == n {
		ans += a * b
	}
	return ans
}
