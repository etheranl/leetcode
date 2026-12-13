// @desc see:https://leetcode.com/problems/encode-number/description/

func encode(num int) string {
	num++
	s := strconv.FormatInt(int64(num), 2)
	return s[1:]
}
