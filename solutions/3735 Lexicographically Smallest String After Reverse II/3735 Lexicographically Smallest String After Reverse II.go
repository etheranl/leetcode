// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/

func lexSmallest(s string) string {
	n := len(s)
	const mod1 int64 = 67108859
	const b1Val int64 = 31
	const mod2 int64 = 67108837
	const b2Val int64 = 37

	p1 := make([]int64, n+1)
	s1 := make([]int64, n+1)
	b1 := make([]int64, n+1)
	p2 := make([]int64, n+1)
	s2 := make([]int64, n+1)
	b2 := make([]int64, n+1)
	b1[0] = 1
	b2[0] = 1

	mnCode := byte(123)
	for i := 0; i < n; i++ {
		code := s[i]
		if code < mnCode {
			mnCode = code
		}
		v := int64(code - 96)
		p1[i+1] = (p1[i]*b1Val + v) % mod1
		p2[i+1] = (p2[i]*b2Val + v) % mod2
		b1[i+1] = (b1[i] * b1Val) % mod1
		b2[i+1] = (b2[i] * b2Val) % mod2
	}
	for i := n - 1; i >= 0; i-- {
		v := int64(s[i] - 96)
		s1[i] = (s1[i+1]*b1Val + v) % mod1
		s2[i] = (s2[i+1]*b2Val + v) % mod2
	}

	prefHash1 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := p1[r+1] - (p1[l]*b1[r-l+1])%mod1
		if h < 0 {
			h += mod1
		}
		return h
	}
	sufHash1 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := s1[l] - (s1[r+1]*b1[r-l+1])%mod1
		if h < 0 {
			h += mod1
		}
		return h
	}
	prefHash2 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := p2[r+1] - (p2[l]*b2[r-l+1])%mod2
		if h < 0 {
			h += mod2
		}
		return h
	}
	sufHash2 := func(l, r int) int64 {
		if l > r {
			return 0
		}
		h := s2[l] - (s2[r+1]*b2[r-l+1])%mod2
		if h < 0 {
			h += mod2
		}
		return h
	}

	totalHash1 := func(k, t, l int) int64 {
		if t == 0 {
			if l <= k {
				return sufHash1(k-l, k-1)
			}
			return (sufHash1(0, k-1)*b1[l-k] + prefHash1(k, l-1)) % mod1
		}
		nk := n - k
		if l <= nk {
			return prefHash1(0, l-1)
		}
		return (prefHash1(0, nk-1)*b1[l-nk] + sufHash1(n-(l-nk), n-1)) % mod1
	}

	totalHash2 := func(k, t, l int) int64 {
		if t == 0 {
			if l <= k {
				return sufHash2(k-l, k-1)
			}
			return (sufHash2(0, k-1)*b2[l-k] + prefHash2(k, l-1)) % mod2
		}
		nk := n - k
		if l <= nk {
			return prefHash2(0, l-1)
		}
		return (prefHash2(0, nk-1)*b2[l-nk] + sufHash2(n-(l-nk), n-1)) % mod2
	}

	getCharCode := func(k, t, idx int) byte {
		if t == 0 {
			if idx < k {
				return s[k-1-idx]
			}
			return s[idx]
		}
		nk := n - k
		if idx < nk {
			return s[idx]
		}
		return s[n-1-(idx-nk)]
	}

	bestK, bestT := 1, 0
	isLess := func(k, t int) bool {
		left, right := 0, n-1
		for left <= right {
			mid := (left + right) >> 1
			l := mid + 1
			if totalHash1(k, t, l) != totalHash1(bestK, bestT, l) ||
				totalHash2(k, t, l) != totalHash2(bestK, bestT, l) {
				right = mid - 1
			} else {
				left = mid + 1
			}
		}
		return left < n && getCharCode(k, t, left) < getCharCode(bestK, bestT, left)
	}

	for k := 1; k <= n; k++ {
		if s[k-1] != mnCode {
			continue
		}
		if isLess(k, 0) {
			bestK = k
			bestT = 0
		}
	}
	lastCode := s[n-1]
	for k := 1; k <= n; k++ {
		if s[n-k] < lastCode {
			continue
		}
		if isLess(k, 1) {
			bestK = k
			bestT = 1
		}
	}

	buf := []byte(s)
	if bestT == 0 {
		for l, r := 0, bestK-1; l < r; l, r = l+1, r-1 {
			buf[l], buf[r] = buf[r], buf[l]
		}
	} else {
		for l, r := n-bestK, n-1; l < r; l, r = l+1, r-1 {
			buf[l], buf[r] = buf[r], buf[l]
		}
	}
	return string(buf)
}
