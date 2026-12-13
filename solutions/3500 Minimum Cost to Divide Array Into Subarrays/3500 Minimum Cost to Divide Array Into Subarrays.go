// @desc see:https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/

import "math/big"

func minimumCost(nums []int, cost []int, k int) int64 {
	n := len(nums)
	p1 := make([]int64, n+1)
	p2 := make([]int64, n+1)
	for i := 0; i < n; i++ {
		p1[i+1] = p1[i] + int64(nums[i])
		p2[i+1] = p2[i] + int64(cost[i])
	}

	var hullA, hullB []int64
	head := 0

	lhs := new(big.Int)
	rhs := new(big.Int)
	t1 := new(big.Int)
	t2 := new(big.Int)
	isBad := func(a1, b1, a2, b2, a3, b3 int64) bool {
		t1.SetInt64(b2 - b3)
		t2.SetInt64(a2 - a1)
		lhs.Mul(t1, t2)
		t1.SetInt64(b1 - b2)
		t2.SetInt64(a3 - a2)
		rhs.Mul(t1, t2)
		return lhs.Cmp(rhs) >= 0
	}

	var dp int64
	k64 := int64(k)
	for i := n - 1; i >= 0; i-- {
		a := -p1[i+1]
		b := dp + p1[i+1]*p2[i+1]
		for len(hullA)-head >= 2 &&
			isBad(
				hullA[len(hullA)-2], hullB[len(hullB)-2],
				hullA[len(hullA)-1], hullB[len(hullB)-1],
				a, b,
			) {
			hullA = hullA[:len(hullA)-1]
			hullB = hullB[:len(hullB)-1]
		}
		hullA = append(hullA, a)
		hullB = append(hullB, b)

		x := p2[i]
		for head+1 < len(hullA) &&
			hullA[head+1]*x+hullB[head+1] <= hullA[head]*x+hullB[head] {
			head++
		}
		dp = hullA[head]*x + hullB[head] + k64*(p2[n]-p2[i])
	}
	return dp
}
