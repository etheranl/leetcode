// @desc see:https://leetcode.com/problems/guess-the-word/description/

import "math/rand"

/**
 * // This is the Master's API interface.
 * // You should not implement it, or speculate about its implementation
 * type Master struct {
 * }
 *
 * func (this *Master) Guess(word string) int {}
 */
func findSecretWord(words []string, master *Master) {
	countMatches := func(w1, w2 string) int {
		matches := 0
		for i := 0; i < len(w1); i++ {
			if w1[i] == w2[i] {
				matches++
			}
		}
		return matches
	}

	for attempt := 0; attempt < 30 && len(words) > 0; attempt++ {
		randomWord := words[rand.Intn(len(words))]
		matchCount := master.Guess(randomWord)
		if matchCount == 6 {
			return
		}
		target := matchCount
		if target == -1 {
			target = 0
		}
		filtered := words[:0]
		for _, w := range words {
			if countMatches(w, randomWord) == target {
				filtered = append(filtered, w)
			}
		}
		words = filtered
	}
}
