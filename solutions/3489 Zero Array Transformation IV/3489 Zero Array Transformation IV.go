// @desc see:https://leetcode.com/problems/zero-array-transformation-iv/description/

import "math/big"

func minZeroArray(nums []int, queries [][]int) int {
	ans := 0
	one := big.NewInt(1)
	shifted := new(big.Int)
	limitMask := new(big.Int)

	for i, target := range nums {
		if target == 0 {
			continue
		}
		limitMask.Lsh(one, uint(target+1))
		limitMask.Sub(limitMask, one)
		mask := big.NewInt(1)
		found := -1

		for k, q := range queries {
			l, r, val := q[0], q[1], q[2]
			if l <= i && i <= r {
				shifted.Lsh(mask, uint(val))
				mask.Or(mask, shifted)
				mask.And(mask, limitMask)
				if mask.Bit(target) == 1 {
					found = k + 1
					break
				}
			}
		}
		if found == -1 {
			return -1
		}
		if found > ans {
			ans = found
		}
	}
	return ans
}
