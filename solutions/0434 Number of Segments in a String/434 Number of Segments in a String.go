// @desc see:https://leetcode.com/problems/number-of-segments-in-a-string/description/

func countSegments(s string) int {
	ans := 0
	for _, t := range strings.Split(s, " ") {
		if len(t) > 0 {
			ans++
		}
	}
	return ans
}
