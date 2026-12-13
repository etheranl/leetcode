// @desc see:https://leetcode.com/problems/minimum-moves-to-convert-string/description/

func minimumMoves(s string) (ans int) {
	for i := 0; i < len(s); i++ {
		if s[i] == 'X' {
			ans++
			i += 2
		}
	}
	return
}
