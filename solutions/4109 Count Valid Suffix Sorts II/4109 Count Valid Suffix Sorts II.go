// @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/

func countSuffix(nums []int, target []int) []int {
	n, m := len(nums), len(target)
	sLen := n + 1 + m
	s := make([]int, sLen)
	maxVal := 0
	for i, x := range nums {
		s[i] = x
		if x > maxVal {
			maxVal = x
		}
	}
	s[n] = 0
	for i, x := range target {
		s[n+1+i] = x
		if x > maxVal {
			maxVal = x
		}
	}

	z := make([]int, sLen)
	for i, l, r := 1, 0, 0; i < sLen; i++ {
		if i <= r {
			z[i] = min(r-i+1, z[i-l])
		}
		for i+z[i] < sLen && s[z[i]] == s[i+z[i]] {
			z[i]++
		}
		if i+z[i]-1 > r {
			l, r = i, i+z[i]-1
		}
	}

	prefix := make([]int, m)
	for i := 0; i+1 < m; i++ {
		if target[i] >= target[i+1] {
			prefix[i+1] = prefix[i]
		} else {
			prefix[i+1] = i + 1
		}
	}

	cnt := make([]int, maxVal+1)
	nonZero := 0
	for _, x := range nums {
		if cnt[x] == 0 {
			nonZero++
		}
		cnt[x]++
	}

	result := make([]int, m-n+1)
	for i := 0; i < m; i++ {
		x := target[i]
		if cnt[x] == 0 {
			nonZero++
		}
		cnt[x]--
		if cnt[x] == 0 {
			nonZero--
		}

		k := i - n + 1
		if k < 0 {
			continue
		}

		if nonZero == 0 {
			hi := min(z[n+1+k], n-1)
			lo := max(prefix[i]-k, 0)
			if hi >= lo {
				result[k] = hi - lo + 1
			} else {
				result[k] = 0
			}
		} else {
			result[k] = 0
		}

		out := target[k]
		if cnt[out] == 0 {
			nonZero++
		}
		cnt[out]++
		if cnt[out] == 0 {
			nonZero--
		}
	}
	return result
}
