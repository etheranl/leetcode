// @desc see:https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/description/

/**
 * The read4 API is already defined for you.
 *
 *     read4 := func(buf4 []byte) int
 *
 * // Below is an example of how the read4 API can be called.
 * file := File("abcdefghijk") // File is "abcdefghijk", initially file pointer (fp) points to 'a'
 * buf4 := make([]byte, 4) // Create buffer with enough space to store characters
 * read4(buf4) // read4 returns 4. Now buf4 = ['a','b','c','d'], fp points to 'e'
 */
var solution = func (read4 func([]byte) int) func([]byte, int) int {
	cache := make([]byte, 4)
	cacheIndex := 0
	cacheSize := 0
	return func(buf []byte, n int) int {
		charsRead := 0
		for charsRead < n {
			if cacheIndex >= cacheSize {
				cacheSize = read4(cache)
				cacheIndex = 0
				if cacheSize == 0 {
					break
				}
			}
			buf[charsRead] = cache[cacheIndex]
			charsRead++
			cacheIndex++
		}
		return charsRead
	}
}
