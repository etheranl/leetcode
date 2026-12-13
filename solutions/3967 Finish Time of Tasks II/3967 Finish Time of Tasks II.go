// @desc see:https://leetcode.com/problems/finish-time-of-tasks-ii/description/

import "math/big"

func finishTime(n int, edges [][]int, baseTime []int) int64 {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	order := make([]int, n)
	tail := 0
	order[tail] = 0
	tail++
	for head := 0; head < tail; head++ {
		u := order[head]
		p := parent[u]
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			parent[v] = u
			order[tail] = v
			tail++
		}
	}

	calcNode := func(mx, mn *big.Int, base int) *big.Int {
		res := big.NewInt(int64(base))
		if mx != nil {
			tmp := new(big.Int).Lsh(mx, 1)
			tmp.Sub(tmp, mn)
			res.Add(res, tmp)
		}
		return res
	}

	dp := make([]*big.Int, n)
	for idx := n - 1; idx >= 0; idx-- {
		u := order[idx]
		p := parent[u]
		var mx, mn *big.Int
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			val := dp[v]
			if mx == nil || val.Cmp(mx) > 0 {
				mx = val
			}
			if mn == nil || val.Cmp(mn) < 0 {
				mn = val
			}
		}
		dp[u] = calcNode(mx, mn, baseTime[u])
	}

	var result *big.Int
	up := make([]*big.Int, n)
	for idx := 0; idx < n; idx++ {
		u := order[idx]
		p := parent[u]
		var mx1, mx2, mn1, mn2 *big.Int
		for _, v := range adj[u] {
			x := dp[v]
			if v == p {
				x = up[u]
			}
			if mx1 == nil || x.Cmp(mx1) > 0 {
				mx2 = mx1
				mx1 = x
			} else if mx2 == nil || x.Cmp(mx2) > 0 {
				mx2 = x
			}
			if mn1 == nil || x.Cmp(mn1) < 0 {
				mn2 = mn1
				mn1 = x
			} else if mn2 == nil || x.Cmp(mn2) < 0 {
				mn2 = x
			}
		}
		total := calcNode(mx1, mn1, baseTime[u])
		if result == nil || total.Cmp(result) < 0 {
			result = total
		}
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			dv := dp[v]
			mx := mx1
			if dv == mx1 {
				mx = mx2
			}
			mn := mn1
			if dv == mn1 {
				mn = mn2
			}
			up[v] = calcNode(mx, mn, baseTime[u])
		}
	}
	return result.Int64()
}
