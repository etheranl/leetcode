// @desc see:https://leetcode.com/problems/count-valid-substrings-ii/description/

func countValidSubstrings(s string) int64 {
	var result int64
	dp0, dp1, dp2 := -1, -1, -1
	for i := 0; i < len(s); i++ {
		switch s[i] {
		case 'a':
			dp0 = i
		case 'b':
			dp1 = dp0
		case 'c':
			dp2 = dp1
		}
		result += int64(i - dp2)
	}
	return result
}
