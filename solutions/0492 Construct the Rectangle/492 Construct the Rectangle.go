// @desc see:https://leetcode.com/problems/construct-the-rectangle/description/

func constructRectangle(area int) []int {
	w := int(math.Sqrt(float64(area)))
	for area%w != 0 {
		w--
	}
	return []int{area / w, w}
}
