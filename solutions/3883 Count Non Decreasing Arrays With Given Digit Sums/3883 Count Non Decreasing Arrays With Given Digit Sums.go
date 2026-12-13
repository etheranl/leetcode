// @desc see:https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/description/

var digitSumLookup = func() [51][]int {
	var res [51][]int
	for i := 0; i <= 5000; i++ {
		x, s := i, 0
		for x > 0 {
			s += x % 10
			x /= 10
		}
		res[s] = append(res[s], i)
	}
	return res
}()

func countArrays(digitSum []int) int {
	const mod = 1000000007
	type state struct{ val, cnt int }
	dp := []state{{0, 1}}
	for _, d := range digitSum {
		if d < 0 || d >= len(digitSumLookup) || len(digitSumLookup[d]) == 0 {
			return 0
		}
		vals := digitSumLookup[d]
		next := make([]state, 0, len(vals))
		prefix, i := 0, 0
		for _, v := range vals {
			for i < len(dp) && dp[i].val <= v {
				prefix += dp[i].cnt
				if prefix >= mod {
					prefix -= mod
				}
				i++
			}
			if prefix > 0 {
				next = append(next, state{v, prefix})
			}
		}
		if len(next) == 0 {
			return 0
		}
		dp = next
	}
	ans := 0
	for _, s := range dp {
		ans += s.cnt
		if ans >= mod {
			ans -= mod
		}
	}
	return ans
}
