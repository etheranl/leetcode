// @desc see:https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/

func countSubstrings(s string, c byte) int64 {
	cnt := int64(strings.Count(s, string(c)))
	return cnt + cnt*(cnt-1)/2
}
