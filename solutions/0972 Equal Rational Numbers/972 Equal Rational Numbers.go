// @desc see:https://leetcode.com/problems/equal-rational-numbers/description/

import (
	"math"
	"strconv"
	"strings"
)

func isRationalEqual(s string, t string) bool {
	parseRational := func(str string) float64 {
		dotIdx := strings.IndexByte(str, '.')
		if dotIdx == -1 {
			v, _ := strconv.Atoi(str)
			return float64(v)
		}
		intStr := str[:dotIdx]
		decStr := str[dotIdx+1:]
		if decStr == "" {
			v, _ := strconv.Atoi(intStr)
			return float64(v)
		}
		openParen := strings.IndexByte(decStr, '(')
		if openParen == -1 {
			intVal, _ := strconv.Atoi(intStr)
			fracVal, _ := strconv.ParseFloat("0."+decStr, 64)
			return float64(intVal) + fracVal
		}
		nonRepeating := decStr[:openParen]
		repeating := decStr[openParen+1 : len(decStr)-1]

		intVal, _ := strconv.Atoi(intStr)
		nonRepeatVal := 0.0
		if nonRepeating != "" {
			nonRepeatVal, _ = strconv.ParseFloat("0."+nonRepeating, 64)
		}
		repInt, _ := strconv.Atoi(repeating)
		repeatVal := float64(repInt) / (math.Pow10(len(repeating)) - 1) / math.Pow10(len(nonRepeating))
		return float64(intVal) + nonRepeatVal + repeatVal
	}

	return math.Abs(parseRational(s)-parseRational(t)) < 1e-10
}
