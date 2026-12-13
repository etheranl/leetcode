// @desc see:https://leetcode.com/problems/subtree-inversion-sum-ii/description/

func subtreeInversionSum(edges [][]int, nums []int, k int) int64 {
	n := len(nums)
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	half := k >> 1
	makeDp := func(val int64) []int64 {
		dp := make([]int64, k)
		for i := range dp {
			dp[i] = val
		}
		return dp
	}

	type frame struct {
		u, p, idx int
		dp1, dp2  []int64
	}
	stk := []frame{{u: 0, p: -1, idx: 0, dp1: makeDp(int64(nums[0])), dp2: makeDp(int64(nums[0]))}}

	for len(stk) > 0 {
		top := &stk[len(stk)-1]
		u, p := top.u, top.p
		neighbors := adj[u]
		for top.idx < len(neighbors) && neighbors[top.idx] == p {
			top.idx++
		}
		if top.idx < len(neighbors) {
			v := neighbors[top.idx]
			top.idx++
			stk = append(stk, frame{u: v, p: u, idx: 0, dp1: makeDp(int64(nums[v])), dp2: makeDp(int64(nums[v]))})
		} else {
			dp1, dp2 := top.dp1, top.dp2
			stk = stk[:len(stk)-1]
			mx := dp1[0]
			if -dp2[k-1] > mx {
				mx = -dp2[k-1]
			}
			mn := dp2[0]
			if -dp1[k-1] < mn {
				mn = -dp1[k-1]
			}
			for i := k - 1; i > 0; i-- {
				dp1[i] = dp1[i-1]
				dp2[i] = dp2[i-1]
			}
			dp1[0] = mx
			dp2[0] = mn

			if len(stk) == 0 {
				return dp1[0]
			}
			parentTop := &stk[len(stk)-1]
			pDp1, pDp2 := parentTop.dp1, parentTop.dp2
			for i := 0; i < half; i++ {
				j := k - 2 - i
				a1, b1 := pDp1[i]+dp1[j], pDp1[j]+dp1[i]
				if b1 > a1 {
					a1 = b1
				}
				pDp1[i] = a1

				a2, b2 := pDp2[i]+dp2[j], pDp2[j]+dp2[i]
				if b2 < a2 {
					a2 = b2
				}
				pDp2[i] = a2
			}
			for i := half; i < k; i++ {
				pDp1[i] += dp1[i]
				pDp2[i] += dp2[i]
			}
			for i := k - 2; i >= 0; i-- {
				if pDp1[i+1] > pDp1[i] {
					pDp1[i] = pDp1[i+1]
				}
				if pDp2[i+1] < pDp2[i] {
					pDp2[i] = pDp2[i+1]
				}
			}
		}
	}
	return 0
}
