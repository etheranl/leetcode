// @desc see:https://leetcode.com/problems/minimize-string-length/description/

func minimizedStringLength(s string) int {
	ss := map[rune]struct{}{}
	for _, c := range s {
		ss[c] = struct{}{}
	}
	return len(ss)
}
