// @desc see:https://leetcode.com/problems/rotate-string/description/

func rotateString(s string, goal string) bool {
	return len(s) == len(goal) && strings.Contains(s+s, goal)
}
