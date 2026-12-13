// @desc see:https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/description/

func queryString(s string, n int) bool {
	if n > 1000 {
		return false
	}
	for i := n; i > n/2; i-- {
		if !strings.Contains(s, strconv.FormatInt(int64(i), 2)) {
			return false
		}
	}
	return true
}
