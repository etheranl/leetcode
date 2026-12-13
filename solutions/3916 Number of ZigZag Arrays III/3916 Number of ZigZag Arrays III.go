// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/

func zigZagArrays(n int, l int, r int) int {
	const mod = 1000000007
	const mod64 = int64(mod)

	evalF := func(x int) int {
		dp := make([]int, x)
		next := make([]int, x)
		for i := 0; i < x; i++ {
			dp[i] = i
		}
		for step := 0; step < n-2; step++ {
			next[0] = 0
			for i := 0; i < x-1; i++ {
				v := next[i] + dp[x-1-i]
				if v >= mod {
					v -= mod
				}
				next[i+1] = v
			}
			dp, next = next, dp
		}
		total := 0
		for i := 0; i < x; i++ {
			total += dp[i]
			if total >= mod {
				total -= mod
			}
		}
		return (total * 2) % mod
	}

	m := r - l + 1
	if m <= n+1 {
		return evalF(m)
	}

	inv := make([]int64, n+1)
	invFact := make([]int64, n+1)
	inv[0], inv[1] = 1, 1
	invFact[0], invFact[1] = 1, 1
	for i := 2; i <= n; i++ {
		inv[i] = ((mod64 - mod64/int64(i)) * inv[int(mod64%int64(i))]) % mod64
		invFact[i] = (invFact[i-1] * inv[i]) % mod64
	}

	prefix := make([]int64, n+2)
	prefix[0] = 1
	for i := 0; i <= n; i++ {
		prefix[i+1] = (prefix[i] * (int64(m-1-i) % mod64)) % mod64
	}
	suffix := make([]int64, n+2)
	suffix[n+1] = 1
	for i := n; i >= 0; i-- {
		suffix[i] = (suffix[i+1] * (int64(m-1-i) % mod64)) % mod64
	}

	var ans int64
	for i := 0; i <= n; i++ {
		y := int64(evalF(i + 1))
		if y == 0 {
			continue
		}
		term := (((y * prefix[i]) % mod64) * suffix[i+1]) % mod64
		term = (term * invFact[i]) % mod64
		term = (term * invFact[n-i]) % mod64
		if (n-i)&1 != 0 {
			ans = (ans + mod64 - term) % mod64
		} else {
			ans = (ans + term) % mod64
		}
	}
	return int(ans)
}
