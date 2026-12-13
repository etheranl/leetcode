// @desc see:https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/

func minFlips(s string) int {
	n := len(s)
	cnt0 := 0
	for i := 0; i < n; i++ {
		if s[i] == '0' {
			cnt0++
		}
	}
	cnt1 := n - cnt0
	ends := 0
	if s[0] == '1' {
		ends++
	}
	if s[n-1] == '1' {
		ends++
	}
	ans := cnt0
	v1 := cnt1 - 1
	if v1 < 0 {
		v1 = 0
	}
	if v1 < ans {
		ans = v1
	}
	v2 := cnt1 - ends
	if v2 < 0 {
		v2 = 0
	}
	if v2 < ans {
		ans = v2
	}
	return ans
}
