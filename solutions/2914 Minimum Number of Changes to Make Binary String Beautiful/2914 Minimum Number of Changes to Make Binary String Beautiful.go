// @desc see:https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/description/

func minChanges(s string) (ans int) {
	for i := 1; i < len(s); i += 2 {
		if s[i] != s[i-1] {
			ans++
		}
	}
	return
}
