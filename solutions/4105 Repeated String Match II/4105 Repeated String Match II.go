// @desc see:https://leetcode.com/problems/repeated-string-match-ii/description/

func repeatedStringMatch(a string, b string, x int, y int) bool {
	gcd := func(p, q int) int {
		for q != 0 {
			p, q = q, p%q
		}
		return p
	}

	n, m := len(a), len(b)
	g := gcd(n, m)
	totalA := int64(n) * int64(x)
	totalB := int64(m) * int64(y)
	if totalA < totalB {
		return false
	}

	l := int(min(totalB, int64(n+m-g)))
	limit := n
	if l == n+m-g {
		limit = g
	}
	cnt := int(min(int64(limit), totalA-totalB+1))
	textLen := l + cnt - 1

	pat := make([]byte, l)
	for i := 0; i < l; i++ {
		pat[i] = b[i%m]
	}

	lps := make([]int, l)
	for i := range lps {
		lps[i] = -1
	}
	for i, j := 1, -1; i < l; i++ {
		for j >= 0 && pat[j+1] != pat[i] {
			j = lps[j]
		}
		if pat[j+1] == pat[i] {
			j++
		}
		lps[i] = j
	}

	for i, j := 0, -1; i < textLen; i++ {
		ch := a[i%n]
		for j >= 0 && pat[j+1] != ch {
			j = lps[j]
		}
		if pat[j+1] == ch {
			j++
		}
		if j+1 == l {
			return true
		}
	}
	return false
}
