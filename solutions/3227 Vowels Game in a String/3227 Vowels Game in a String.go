// @desc see:https://leetcode.com/problems/vowels-game-in-a-string/description/

func doesAliceWin(s string) bool {
	vowels := "aeiou"
	for _, c := range s {
		if strings.ContainsRune(vowels, c) {
			return true
		}
	}
	return false
}
