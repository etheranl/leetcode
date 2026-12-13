// @desc see:https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/

func countDistinct(s string) int {
	ss := map[string]struct{}{}
	for i := range s {
		for j := i + 1; j <= len(s); j++ {
			ss[s[i:j]] = struct{}{}
		}
	}
	return len(ss)
}
