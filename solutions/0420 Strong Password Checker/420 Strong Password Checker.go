// @desc see:https://leetcode.com/problems/strong-password-checker/description/

func strongPasswordChecker(password string) int {
	n := len(password)
	hasLower, hasUpper, hasDigit := false, false, false
	for i := 0; i < n; i++ {
		c := password[i]
		switch {
		case c >= 'a' && c <= 'z':
			hasLower = true
		case c >= 'A' && c <= 'Z':
			hasUpper = true
		case c >= '0' && c <= '9':
			hasDigit = true
		}
	}
	missing := 3
	if hasLower {
		missing--
	}
	if hasUpper {
		missing--
	}
	if hasDigit {
		missing--
	}

	replace, one, two := 0, 0, 0
	for i := 0; i < n; {
		j := i
		for j < n && password[j] == password[i] {
			j++
		}
		runLen := j - i
		if runLen >= 3 {
			replace += runLen / 3
			if runLen%3 == 0 {
				one++
			} else if runLen%3 == 1 {
				two++
			}
		}
		i = j
	}

	maxInt := func(a, b int) int {
		if a > b {
			return a
		}
		return b
	}
	minInt := func(a, b int) int {
		if a < b {
			return a
		}
		return b
	}

	if n < 6 {
		return maxInt(missing, 6-n)
	}
	if n <= 20 {
		return maxInt(missing, replace)
	}
	remove := n - 20
	replace -= minInt(remove, one)
	replace -= minInt(maxInt(remove-one, 0), two*2) / 2
	replace -= maxInt(remove-one-2*two, 0) / 3
	return remove + maxInt(missing, replace)
}
