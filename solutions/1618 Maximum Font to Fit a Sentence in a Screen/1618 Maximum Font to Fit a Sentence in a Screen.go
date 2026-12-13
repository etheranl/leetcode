// @desc see:https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/

/**
 * // This is the FontInfo's API interface.
 * // You should not implement it, or speculate about its implementation
 * type FontInfo interface {
 *     GetWidth(fontSize int, ch byte) int
 *     GetHeight(fontSize int) int
 * }
 */

func maxFont(text string, w int, h int, fonts []int, fontInfo FontInfo) int {
	check := func(size int) bool {
		if fontInfo.GetHeight(size) > h {
			return false
		}
		width := 0
		for i := 0; i < len(text); i++ {
			width += fontInfo.GetWidth(size, text[i])
			if width > w {
				return false
			}
		}
		return true
	}

	left, right := 0, len(fonts)-1
	for left < right {
		mid := (left + right + 1) >> 1
		if check(fonts[mid]) {
			left = mid
		} else {
			right = mid - 1
		}
	}
	if check(fonts[left]) {
		return fonts[left]
	}
	return -1
}
