// @desc see:https://leetcode.com/problems/next-closest-time/description/

import "sort"

func nextClosestTime(time string) string {
	seen := make(map[byte]bool)
	var sortedDigits []byte
	for i := 0; i < len(time); i++ {
		if time[i] == ':' {
			continue
		}
		if !seen[time[i]] {
			seen[time[i]] = true
			sortedDigits = append(sortedDigits, time[i])
		}
	}
	sort.Slice(sortedDigits, func(i, j int) bool {
		return sortedDigits[i] < sortedDigits[j]
	})

	buf := []byte(time)
	for i := 3; i >= 0; i-- {
		pos := i
		if i >= 2 {
			pos = i + 1
		}
		curDigit := buf[pos]
		for _, digit := range sortedDigits {
			if digit > curDigit {
				cand := append([]byte(nil), buf...)
				cand[pos] = digit
				h := int(cand[0]-'0')*10 + int(cand[1]-'0')
				m := int(cand[3]-'0')*10 + int(cand[4]-'0')
				if h < 24 && m < 60 {
					return string(cand)
				}
			}
		}
		buf[pos] = sortedDigits[0]
	}

	d := sortedDigits[0]
	return string([]byte{d, d, ':', d, d})
}
