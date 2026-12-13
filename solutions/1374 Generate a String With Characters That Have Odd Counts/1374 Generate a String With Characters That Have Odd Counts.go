// @desc see:https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/

func generateTheString(n int) string {
	ans := strings.Repeat("a", n-1)
	if n%2 == 0 {
		ans += "b"
	} else {
		ans += "a"
	}
	return ans
}
