// @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/

func hasSameDigits(s string) bool {
	n := len(s)
	pascalMod5 := [5][5]int{
		{1, 0, 0, 0, 0},
		{1, 1, 0, 0, 0},
		{1, 2, 1, 0, 0},
		{1, 3, 3, 1, 0},
		{1, 4, 1, 4, 1},
	}

	binomialMod5 := func(k, n int) int {
		if k > n {
			return 0
		}
		res := 1
		for k > 0 || n > 0 {
			ki := k % 5
			ni := n % 5
			if ki > ni {
				return 0
			}
			res = (res * pascalMod5[ni][ki]) % 5
			k /= 5
			n /= 5
		}
		return res
	}

	binomialMod10 := func(k, n int) int {
		mod2 := 0
		if (k & n) == k {
			mod2 = 1
		}
		mod5 := binomialMod5(k, n)
		for i := 0; i < 10; i++ {
			if i%2 == mod2 && i%5 == mod5 {
				return i
			}
		}
		return 0
	}

	sum1, sum2 := 0, 0
	for i := 0; i <= n-2; i++ {
		coeff := binomialMod10(i, n-2)
		sum1 = (sum1 + coeff*int(s[i]-'0')) % 10
		sum2 = (sum2 + coeff*int(s[i+1]-'0')) % 10
	}
	return sum1 == sum2
}
