// @desc see:https://leetcode.com/problems/largest-even-number/description/

func largestEven(s string) string {
	return strings.TrimRight(s, "1")
}
