// @desc see:https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/

func minimumPerimeter(neededApples int64) int64 {
	var x int64 = 1
	for 2*x*(x+1)*(2*x+1) < neededApples {
		x++
	}
	return 8 * x
}
