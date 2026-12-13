// @desc see:https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/

func maxTotal(nums []int, s string) int64 {
	n := len(nums)
	var result int64
	i := 0
	for i < n {
		if s[i] == '0' {
			i++
			continue
		}
		var mn int64
		if i > 0 {
			mn = int64(nums[i-1])
		}
		result += mn
		j := i
		for j < n && s[j] == '1' {
			v := int64(nums[j])
			result += v
			if v < mn {
				mn = v
			}
			j++
		}
		result -= mn
		i = j
	}
	return result
}
