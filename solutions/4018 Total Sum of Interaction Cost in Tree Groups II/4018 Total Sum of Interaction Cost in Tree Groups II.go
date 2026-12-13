// @desc see:https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/

func interactionCosts(n int, edges [][]int, group []int) int64 {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	total := make([]int64, n+1)
	for i := 0; i < n; i++ {
		total[group[i]]++
	}

	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	order := make([]int, n)
	stk := []int{0}
	ordLen := 0
	for len(stk) > 0 {
		u := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		order[ordLen] = u
		ordLen++
		p := parent[u]
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			parent[v] = u
			stk = append(stk, v)
		}
	}

	cnt := make([]map[int]int64, n)
	cnt2 := make([]int64, n)
	var result int64
	for idx := ordLen - 1; idx >= 0; idx-- {
		u := order[idx]
		g0 := group[u]
		mp := map[int]int64{g0: 1}
		sum := total[g0] - 1
		p := parent[u]
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			childMp := cnt[v]
			cnt[v] = nil
			if len(mp) < len(childMp) {
				mp, childMp = childMp, mp
				sum = cnt2[v]
			}
			for g, c := range childMp {
				cur := mp[g]
				nxt := cur + c
				tot := total[g]
				sum += nxt*(tot-nxt) - cur*(tot-cur)
				mp[g] = nxt
			}
		}
		cnt[u] = mp
		cnt2[u] = sum
		result += sum
	}
	return result
}
