// @desc see:https://leetcode.com/problems/maximum-containers-on-a-ship/description/

func maxContainers(n int, w int, maxWeight int) int {
	return min(n*n*w, maxWeight) / w
}
