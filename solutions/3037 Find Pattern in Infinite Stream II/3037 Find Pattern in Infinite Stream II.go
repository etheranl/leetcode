// @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/

/**
 * Definition for an infinite stream.
 * type InfiniteStream interface {
 *     Next() int
 * }
 */
func findPattern(stream InfiniteStream, pattern []int) int {
	m := len(pattern)
	failure := make([]int, m)
	prefixLen := 0
	for i := 1; i < m; i++ {
		for prefixLen > 0 && pattern[prefixLen] != pattern[i] {
			prefixLen = failure[prefixLen-1]
		}
		if pattern[prefixLen] == pattern[i] {
			prefixLen++
		}
		failure[i] = prefixLen
	}

	patternIdx := 0
	for streamIdx := 0; ; streamIdx++ {
		bit := stream.Next()
		for patternIdx > 0 && pattern[patternIdx] != bit {
			patternIdx = failure[patternIdx-1]
		}
		if pattern[patternIdx] == bit {
			patternIdx++
		}
		if patternIdx == m {
			return streamIdx - m + 1
		}
	}
}
