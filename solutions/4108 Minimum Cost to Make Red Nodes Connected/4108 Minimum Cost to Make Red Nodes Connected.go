// @desc see:https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/description/

func minCost(n int, colors string, edges [][]int) int64 {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	order := make([]int, n)
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -2
	}
	parent[0] = -1
	stk := []int{0}
	idx := 0
	for len(stk) > 0 {
		u := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		order[idx] = u
		idx++
		for _, v := range adj[u] {
			if parent[v] == -2 {
				parent[v] = u
				stk = append(stk, v)
			}
		}
	}

	dp1 := make([]int64, n)
	dp2 := make([]int64, n)
	var total, mn int64
	for i := n - 1; i >= 0; i-- {
		u := order[i]
		p := parent[u]
		var sz int64 = 1
		var delta int64
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			sz += dp1[v]
			if dp2[v] < 0 {
				delta += dp2[v]
			}
		}
		dp1[u] = sz
		if colors[u] == 'R' {
			total += sz
			delta -= sz
		} else {
			delta += sz
		}
		dp2[u] = delta
		if delta < mn {
			mn = delta
		}
	}
	return total + mn
}
