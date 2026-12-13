// @desc see:https://leetcode.com/problems/remove-trailing-zeros-from-a-string/description/

func removeTrailingZeros(num string) string {
	i := len(num) - 1
	for num[i] == '0' {
		i--
	}
	return num[:i+1]
}
