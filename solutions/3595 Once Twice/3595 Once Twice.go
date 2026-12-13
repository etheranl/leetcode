// @desc see:https://leetcode.com/problems/once-twice/description/

func onceTwice(nums []int) []int {
	var dp0 int32 = -1
	var dp1, dp2 int32
	for _, num := range nums {
		x := int32(num)
		n0 := (x & dp2) | (^x & dp0)
		n1 := (x & dp0) | (^x & dp1)
		n2 := (x & dp1) | (^x & dp2)
		dp0, dp1, dp2 = n0, n1, n2
	}

	var b0 int32 = -1
	var b1, b2 int32
	for _, num := range nums {
		x := int32(num)
		if (^x&dp1) != 0 || (x&dp2) != 0 {
			continue
		}
		n0 := (x & b2) | (^x & b0)
		n1 := (x & b0) | (^x & b1)
		n2 := (x & b1) | (^x & b2)
		b0, b1, b2 = n0, n1, n2
	}

	return []int{int(b1), int((b1 ^ dp1) | dp2)}
}
