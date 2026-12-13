// @desc see:https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/description/

func mostWordsFound(sentences []string) (ans int) {
	for _, s := range sentences {
		cnt := 1 + strings.Count(s, " ")
		if ans < cnt {
			ans = cnt
		}
	}
	return
}
