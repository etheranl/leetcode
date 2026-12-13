// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/

func minOperations(s1 string, s2 string) int {
	n := len(s1)
	if n == 1 && s1[0] == '1' && s2[0] == '0' {
		return -1
	}
	result := 0
	changed := false
	for i := 0; i < n; i++ {
		curr := s1[i]
		if changed {
			curr = '0'
		}
		changed = false
		if curr == s2[i] {
			continue
		}
		if curr == '0' {
			result++
		} else if i+1 < n {
			if s1[i+1] == '1' {
				result++
			} else {
				result += 2
			}
			changed = true
		} else {
			result += 2
		}
	}
	return result
}
