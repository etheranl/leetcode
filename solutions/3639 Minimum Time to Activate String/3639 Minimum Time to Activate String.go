// @desc see:https://leetcode.com/problems/minimum-time-to-activate-string/description/

func minTime(s string, order []int, k int) int {
	n := len(s)
	cnt := int64(n) * int64(n+1) / 2
	target := int64(k)
	if cnt < target {
		return -1
	}

	left := make([]int, n)
	right := make([]int, n)
	for i := 0; i < n; i++ {
		left[i] = i - 1
		right[i] = i + 1
	}

	for t := n - 1; t >= 0; t-- {
		i := order[t]
		l, r := left[i], right[i]
		cnt -= int64(i-l) * int64(r-i)
		if cnt < target {
			return t
		}
		if l >= 0 {
			right[l] = r
		}
		if r < n {
			left[r] = l
		}
	}
	return 0
}
