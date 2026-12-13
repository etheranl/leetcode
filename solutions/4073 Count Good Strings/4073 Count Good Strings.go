// @desc see:https://leetcode.com/problems/count-good-strings/description/

func countGoodStrings(n int64) int {
	const mod int64 = 1_000_000_007
	k := n
	var r00, r01, r10, r11 int64 = 1, 0, 0, 1
	var a00, a01, a10, a11 int64 = 1, 1, 1, 0
	for k > 0 {
		if k&1 == 1 {
			n00 := (r00*a00 + r01*a10) % mod
			n01 := (r00*a01 + r01*a11) % mod
			n10 := (r10*a00 + r11*a10) % mod
			n11 := (r10*a01 + r11*a11) % mod
			r00, r01, r10, r11 = n00, n01, n10, n11
		}
		n00 := (a00*a00 + a01*a10) % mod
		n01 := (a00*a01 + a01*a11) % mod
		n10 := (a10*a00 + a11*a10) % mod
		n11 := (a10*a01 + a11*a11) % mod
		a00, a01, a10, a11 = n00, n01, n10, n11
		k >>= 1
	}
	return int((2 * r01) % mod)
}
