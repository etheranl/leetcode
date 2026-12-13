// @desc see:https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/description/

func smallestSubsequence(s string, k int, letter byte, repetition int) string {
	n := len(s)
	letterTotal := 0
	for i := 0; i < n; i++ {
		if s[i] == letter {
			letterTotal++
		}
	}

	stack := make([]byte, 0, k)
	stackLetterCount := 0
	remainingCount := letterTotal

	for i := 0; i < n; i++ {
		ch := s[i]
		if ch == letter {
			remainingCount--
		}

		for len(stack) > 0 && stack[len(stack)-1] > ch && len(stack)-1+(n-i) >= k &&
			(stack[len(stack)-1] != letter || stackLetterCount+remainingCount > repetition) {
			if stack[len(stack)-1] == letter {
				stackLetterCount--
			}
			stack = stack[:len(stack)-1]
		}

		if len(stack) < k {
			if ch == letter {
				stackLetterCount++
			}
			neededLetters := repetition - stackLetterCount
			remainingPositions := k - len(stack) - 1
			if ch == letter || remainingPositions >= neededLetters {
				stack = append(stack, ch)
			}
		}
	}

	if stackLetterCount < repetition {
		missingLetters := repetition - stackLetterCount
		for i := len(stack) - 1; i >= 0 && missingLetters > 0; i-- {
			if stack[i] != letter {
				stack[i] = letter
				missingLetters--
			}
		}
	}

	return string(stack)
}
