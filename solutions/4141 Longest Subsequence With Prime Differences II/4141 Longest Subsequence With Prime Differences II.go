// @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/

func longestGoodSubsequence(nums []int) int {
	modPow := func(base, exp, mod int64) int64 {
		var res int64 = 1
		base %= mod
		for exp > 0 {
			if exp&1 == 1 {
				res = (res * base) % mod
			}
			base = (base * base) % mod
			exp >>= 1
		}
		return res
	}

	isPrime := func(x int) bool {
		if x < 2 {
			return false
		}
		if x == 2 || x == 3 || x == 5 || x == 7 || x == 11 || x == 13 || x == 17 || x == 19 || x == 23 || x == 29 {
			return true
		}
		if x%2 == 0 || x%3 == 0 || x%5 == 0 || x%7 == 0 || x%11 == 0 || x%13 == 0 || x%17 == 0 || x%19 == 0 || x%23 == 0 || x%29 == 0 {
			return false
		}
		if x < 961 {
			return true
		}
		d := int64(x - 1)
		s := 0
		for d&1 == 0 {
			d >>= 1
			s++
		}
		x64 := int64(x)
		bases := [3]int64{2, 7, 61}
		for _, a := range bases {
			v := modPow(a, d, x64)
			if v == 1 || v == x64-1 {
				continue
			}
			comp := true
			for r := 1; r < s; r++ {
				v = (v * v) % x64
				if v == x64-1 {
					comp = false
					break
				}
			}
			if comp {
				return false
			}
		}
		return true
	}

	buckets := make([][]int, 2)
	maxLen := 0

	for _, x := range nums {
		best := 1
		for length := maxLen; length >= 1; length-- {
			bucket := buckets[length]
			found := false
			for _, y := range bucket {
				diff := x - y
				if diff < 0 {
					diff = -diff
				}
				if isPrime(diff) {
					best = length + 1
					found = true
					break
				}
			}
			if found {
				break
			}
		}
		if best > maxLen {
			maxLen = best
			for len(buckets) <= best {
				buckets = append(buckets, nil)
			}
		}
		buckets[best] = append(buckets[best], x)
	}
	return maxLen
}
