// @desc see:https://leetcode.com/problems/count-beautiful-substrings-ii/description/

func beautifulSubstrings(s string, k int) int64 {
	const aeiouMask = 1065233
	l := pSqrt(k * 4)
	n := len(s)
	sum := n
	var ans int64

	type key struct {
		rem int
		sum int
	}
	counter := make(map[key]int64)
	counter[key{l - 1, sum}] = 1

	for i := 0; i < n; i++ {
		bit := int((aeiouMask >> (s[i] - 'a')) & 1)
		sum += bit*2 - 1
		cur := key{i % l, sum}
		ans += counter[cur]
		counter[cur]++
	}
	return ans
}

func pSqrt(n int) int {
	res := 1
	for i := 2; i*i <= n; i++ {
		i2 := i * i
		for n%i2 == 0 {
			res *= i
			n /= i2
		}
		if n%i == 0 {
			res *= i
			n /= i
		}
	}
	if n > 1 {
		res *= n
	}
	return res
}
