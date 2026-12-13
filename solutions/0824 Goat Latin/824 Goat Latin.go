// @desc see:https://leetcode.com/problems/goat-latin/description/

import "strings"

func toGoatLatin(sentence string) string {
	words := strings.Split(sentence, " ")
	for i, w := range words {
		switch w[0] {
		case 'a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U':
			words[i] = w + "ma" + strings.Repeat("a", i+1)
		default:
			words[i] = w[1:] + w[:1] + "ma" + strings.Repeat("a", i+1)
		}
	}
	return strings.Join(words, " ")
}
