// @desc see:https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/description/

func numOfStrings(patterns []string, word string) (ans int) {
	for _, p := range patterns {
		if strings.Contains(word, p) {
			ans++
		}
	}
	return
}
