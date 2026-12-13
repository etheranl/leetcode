// @desc see:https://leetcode.com/problems/count-shadow-pairs-i/description/

func shadowPairs(nums []int) int64 {
	var result int64
	var stkVal, stkCnt []int
	total := 0
	for _, x := range nums {
		for len(stkVal) > 0 && stkVal[len(stkVal)-1] > x {
			stkVal = stkVal[:len(stkVal)-1]
			total -= stkCnt[len(stkCnt)-1]
			stkCnt = stkCnt[:len(stkCnt)-1]
		}
		if len(stkVal) > 0 && stkVal[len(stkVal)-1] == x {
			result += int64(total - stkCnt[len(stkCnt)-1])
			stkCnt[len(stkCnt)-1]++
		} else {
			result += int64(total)
			stkVal = append(stkVal, x)
			stkCnt = append(stkCnt, 1)
		}
		total++
	}
	return result
}
