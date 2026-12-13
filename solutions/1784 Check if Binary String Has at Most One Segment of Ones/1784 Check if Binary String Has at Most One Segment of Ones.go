// @desc see:https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/

func checkOnesSegment(s string) bool {
	return !strings.Contains(s, "01")
}
