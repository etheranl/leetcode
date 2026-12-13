// @desc see:https://leetcode.com/problems/counting-words-with-a-given-prefix/description/

func prefixCount(words []string, pref string) (ans int) {
	for _, w := range words {
		if strings.HasPrefix(w, pref) {
			ans++
		}
	}
	return
}
