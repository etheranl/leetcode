// @desc see:https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/description/

func isAcronym(words []string, s string) bool {
	t := []byte{}
	for _, w := range words {
		t = append(t, w[0])
	}
	return string(t) == s
}
