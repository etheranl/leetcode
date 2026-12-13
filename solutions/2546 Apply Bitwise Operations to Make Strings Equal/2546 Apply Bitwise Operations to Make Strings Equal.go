// @desc see:https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/

func makeStringsEqual(s string, target string) bool {
	return strings.Contains(s, "1") == strings.Contains(target, "1")
}
