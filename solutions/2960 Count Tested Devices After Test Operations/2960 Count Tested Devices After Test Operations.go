// @desc see:https://leetcode.com/problems/count-tested-devices-after-test-operations/description/

func countTestedDevices(batteryPercentages []int) (ans int) {
	for _, x := range batteryPercentages {
		if x > ans {
			ans++
		}
	}
	return
}
