// @desc see:https://leetcode.com/problems/minimum-unique-word-abbreviation/description/

import (
	"strconv"
	"strings"
)

func minAbbreviation(target string, dictionary []string) string {
	n := len(target)
	minLength := n
	result := target

	var validDict []string
	for _, word := range dictionary {
		if len(word) == n {
			validDict = append(validDict, word)
		}
	}

	getAbbr := func(mask int) string {
		var b strings.Builder
		count := 0
		for i := 0; i < n; i++ {
			if mask&(1<<i) != 0 {
				if count > 0 {
					b.WriteString(strconv.Itoa(count))
					count = 0
				}
				b.WriteByte(target[i])
			} else {
				count++
			}
		}
		if count > 0 {
			b.WriteString(strconv.Itoa(count))
		}
		return b.String()
	}

	conflicts := func(abbr, word string) bool {
		i, j := 0, 0
		for i < len(abbr) && j < len(word) {
			if abbr[i] == word[j] {
				i++
				j++
			} else if abbr[i] >= '0' && abbr[i] <= '9' {
				num := 0
				for i < len(abbr) && abbr[i] >= '0' && abbr[i] <= '9' {
					num = num*10 + int(abbr[i]-'0')
					i++
				}
				j += num
			} else {
				return false
			}
		}
		return i == len(abbr) && j == len(word)
	}

	for mask := 0; mask < (1 << n); mask++ {
		abbr := getAbbr(mask)
		if len(abbr) <= minLength {
			isValid := true
			for _, word := range validDict {
				if conflicts(abbr, word) {
					isValid = false
					break
				}
			}
			if isValid {
				if len(abbr) < minLength {
					minLength = len(abbr)
					result = abbr
				} else if len(abbr) == minLength && abbr < result {
					result = abbr
				}
			}
		}
	}

	return result
}
