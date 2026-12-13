// @desc see:https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/description/

func digitCount(num string) bool {
	cnt := [10]int{}
	for _, c := range num {
		cnt[c-'0']++
	}
	for i, c := range num {
		if int(c-'0') != cnt[i] {
			return false
		}
	}
	return true
}
