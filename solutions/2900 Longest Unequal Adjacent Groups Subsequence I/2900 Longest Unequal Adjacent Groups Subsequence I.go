// @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/description/

func getLongestSubsequence(words []string, groups []int) (ans []string) {
	for i, x := range groups {
		if i == 0 || x != groups[i-1] {
			ans = append(ans, words[i])
		}
	}
	return
}
