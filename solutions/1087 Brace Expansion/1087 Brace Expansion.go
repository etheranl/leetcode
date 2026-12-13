// @desc see:https://leetcode.com/problems/brace-expansion/description/

import (
	"sort"
	"strings"
)

func expand(s string) []string {
	var groups [][]string
	for i := 0; i < len(s); {
		if s[i] == '{' {
			start := i + 1
			for s[i] != '}' {
				i++
			}
			groups = append(groups, strings.Split(s[start:i], ","))
			i++
		} else {
			groups = append(groups, []string{s[i : i+1]})
			i++
		}
	}

	var result []string
	var backtrack func(index int, current string)
	backtrack = func(index int, current string) {
		if index == len(groups) {
			result = append(result, current)
			return
		}
		for _, option := range groups[index] {
			backtrack(index+1, current+option)
		}
	}

	backtrack(0, "")
	sort.Strings(result)
	return result
}
