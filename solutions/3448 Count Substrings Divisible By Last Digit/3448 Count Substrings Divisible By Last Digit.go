// @desc see:https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/

func countSubstrings(s string) int64 {
	n := len(s)
	var result int64

	// digits 1, 2, 5
	for i := 0; i < n; i++ {
		d := int(s[i] - '0')
		if d == 1 || d == 2 || d == 5 {
			result += int64(i + 1)
		}
	}

	// digits 3, 6
	cnt3 := [3]int64{1, 0, 0}
	rem := 0
	for i := 0; i < n; i++ {
		d := int(s[i] - '0')
		rem = (rem + d) % 3
		if d == 3 || d == 6 {
			result += cnt3[rem]
		}
		cnt3[rem]++
	}

	// digit 9
	var cnt9 [9]int64
	cnt9[0] = 1
	rem = 0
	for i := 0; i < n; i++ {
		d := int(s[i] - '0')
		rem = (rem + d) % 9
		if d == 9 {
			result += cnt9[rem]
		}
		cnt9[rem]++
	}

	// digit 4
	for i := 0; i < n; i++ {
		if s[i] == '4' {
			result++
			if i >= 1 && (int(s[i-1]-'0')*10+4)%4 == 0 {
				result += int64(i)
			}
		}
	}

	// digit 8
	for i := 0; i < n; i++ {
		if s[i] == '8' {
			result++
			if i >= 1 {
				v2 := int(s[i-1]-'0')*10 + 8
				if v2%8 == 0 {
					result++
				}
				if i >= 2 && (int(s[i-2]-'0')*100+v2)%8 == 0 {
					result += int64(i - 1)
				}
			}
		}
	}

	// digit 7
	var cnt7 [7]int64
	base := 1
	rem = 0
	for i := n - 1; i >= 0; i-- {
		d := int(s[i] - '0')
		rem = (rem + base*d) % 7
		result += cnt7[rem]
		if d == 7 {
			result++
			cnt7[rem]++
		}
		base = (base * 10) % 7
	}

	return result
}
