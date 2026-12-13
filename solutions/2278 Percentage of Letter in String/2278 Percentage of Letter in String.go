// @desc see:https://leetcode.com/problems/percentage-of-letter-in-string/description/

func percentageLetter(s string, letter byte) int {
	return strings.Count(s, string(letter)) * 100 / len(s)
}
