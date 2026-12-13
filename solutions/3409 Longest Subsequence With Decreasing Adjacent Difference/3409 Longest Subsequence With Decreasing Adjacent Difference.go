// @desc see:https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/

func longestSubsequence(nums []int) int {
	mx := 0
	for _, x := range nums {
		if x > mx {
			mx = x
		}
	}
	dp := make([][]int, mx)
	for i := range dp {
		dp[i] = make([]int, mx)
	}
	result := 2
	for _, x := range nums {
		x--
		row := dp[x]
		for nx := 0; nx < mx; nx++ {
			d := nx - x
			if d < 0 {
				d = -d
			}
			if cand := dp[nx][d] + 1; cand > row[d] {
				row[d] = cand
			}
		}
		for d := mx - 2; d >= 0; d-- {
			if row[d+1] > row[d] {
				row[d] = row[d+1]
			}
		}
		if row[0] > result {
			result = row[0]
		}
	}
	return result
}
