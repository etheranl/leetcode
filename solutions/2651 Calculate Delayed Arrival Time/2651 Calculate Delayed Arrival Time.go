// @desc see:https://leetcode.com/problems/calculate-delayed-arrival-time/description/

func findDelayedArrivalTime(arrivalTime int, delayedTime int) int {
	return (arrivalTime + delayedTime) % 24
}
