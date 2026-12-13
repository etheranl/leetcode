// @desc see:https://leetcode.com/problems/maximum-score-with-co-prime-element/description/

func maxScore(nums []int, maxVal int) int {
	mx := maxVal
	for _, x := range nums {
		if x > mx {
			mx = x
		}
	}

	spf := make([]int, mx+1)
	primes := make([]int, 0)
	for i := 2; i <= mx; i++ {
		if spf[i] == 0 {
			spf[i] = i
			primes = append(primes, i)
		}
		for _, p := range primes {
			if i*p > mx || p > spf[i] {
				break
			}
			spf[i*p] = p
		}
	}

	mu := make([]int, mx+1)
	mu[1] = 1
	for i := 2; i <= mx; i++ {
		p := spf[i]
		prev := i / p
		if spf[prev] == p {
			mu[i] = 0
		} else {
			mu[i] = -mu[prev]
		}
	}

	cnt := make([]int, mx+1)
	for _, x := range nums {
		cnt[x]++
	}

	multipleCnt := make([]int, mx+1)
	for i := 1; i <= mx; i++ {
		sum := 0
		for j := i; j <= mx; j += i {
			sum += cnt[j]
		}
		multipleCnt[i] = sum
	}

	coprimeCnt := make([]int, mx+1)
	for i := 1; i <= mx; i++ {
		w := mu[i] * multipleCnt[i]
		if w == 0 {
			continue
		}
		for j := i; j <= mx; j += i {
			coprimeCnt[j] += w
		}
	}

	n := len(nums)
	result := 0
	for i := 1; i <= mx; i++ {
		c := n - coprimeCnt[i]
		if cnt[i] > 0 {
			sub := 0
			if i != 1 {
				sub = c - 1
			}
			score := i - sub
			if score > result {
				result = score
			}
		} else if i <= maxVal {
			sub := c
			if sub < 1 {
				sub = 1
			}
			score := i - sub
			if score > result {
				result = score
			}
		}
	}
	return result
}
