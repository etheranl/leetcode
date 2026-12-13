// @desc see:https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/description/

func checkString(s string) bool {
	return !strings.Contains(s, "ba")
}
